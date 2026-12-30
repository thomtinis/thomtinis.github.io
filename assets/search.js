const input = document.querySelector(".search input");
const count = document.querySelector(".count");
const groups = [...document.querySelectorAll(".group")].map((element) => ({
  element,
  name: element.querySelector("h3").textContent.toLowerCase(),
  tools: [...element.querySelectorAll("li")],
}));

const search = () => {
  const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
  let found = 0;
  for (const { element, name, tools } of groups) {
    let visible = 0;
    for (const tool of tools) {
      const text = tool.textContent.toLowerCase() + " " + name;
      tool.hidden = !words.every((word) => text.includes(word));
      if (!tool.hidden) visible += 1;
    }
    element.hidden = visible === 0;
    found += visible;
  }
  if (!words.length) count.textContent = "";
  else if (!found) count.textContent = "No tool found. Try another word, such as PDF or video.";
  else count.textContent = found === 1 ? "1 tool" : found + " tools";
};

input.addEventListener("input", search);
search();
