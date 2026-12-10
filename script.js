const messages = [
  "Shout out to all my thai homies",
  "Also check chiko.cc",
  "AAAAAAAAAA",
  "i was too bored to update this s",
  "Have nice day",
  "eat your leaks migu"
];

document.getElementById("feeter").textContent =
  messages[Math.floor(Math.random() * messages.length)];
