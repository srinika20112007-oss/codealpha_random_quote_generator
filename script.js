// Random Quote Generator
document.addEventListener("DOMContentLoaded", () => {
  const quotes = [
    { text: "The best way to get started is to quit talking and begin doing.", author: "Walt Disney", category: "Motivation" },
    { text: "Don’t let yesterday take up too much of today.", author: "Will Rogers", category: "Life" },
    { text: "It’s not whether you get knocked down, it’s whether you get up.", author: "Vince Lombardi", category: "Success" },
    { text: "If you are working on something exciting, it will keep you motivated.", author: "Steve Jobs", category: "Motivation" },
    { text: "Success is not in what you have, but who you are.", author: "Bo Bennett", category: "Success" },
    { text: "Your time is limited, so don’t waste it living someone else’s life.", author: "Steve Jobs", category: "Life" },
    { text: "The harder you work for something, the greater you’ll feel when you achieve it.", author: "Unknown", category: "Motivation" },
    { text: "Dream bigger. Do bigger.", author: "Unknown", category: "Motivation" },
    { text: "Don’t watch the clock; do what it does. Keep going.", author: "Sam Levenson", category: "Success" },
    { text: "Great things never come from comfort zones.", author: "Unknown", category: "Motivation" },
    { text: "Push yourself, because no one else is going to do it for you.", author: "Unknown", category: "Motivation" },
    { text: "Failure is not the opposite of success; it’s part of success.", author: "Arianna Huffington", category: "Learning" },
    { text: "Learning never exhausts the mind.", author: "Leonardo da Vinci", category: "Learning" },
    { text: "The secret of getting ahead is getting started.", author: "Mark Twain", category: "Motivation" },
    { text: "Don’t be afraid to give up the good to go for the great.", author: "John D. Rockefeller", category: "Success" },
    { text: "I find that the harder I work, the more luck I seem to have.", author: "Thomas Jefferson", category: "Success" },
    { text: "Opportunities don’t happen. You create them.", author: "Chris Grosser", category: "Success" },
    { text: "Do what you can with all you have, wherever you are.", author: "Theodore Roosevelt", category: "Life" },
    { text: "Little by little, one travels far.", author: "J.R.R. Tolkien", category: "Learning" },
    { text: "What we think, we become.", author: "Buddha", category: "Life" }
  ];

  const quoteText = document.getElementById("quote-text");
  const quoteAuthor = document.getElementById("quote-author");
  const quoteCategory = document.getElementById("quote-category");
  const quoteCount = document.getElementById("quote-count");
  const newQuoteBtn = document.getElementById("new-quote");
  const copyBtn = document.getElementById("copy-quote");
  const tweetBtn = document.getElementById("tweet-quote");
  const spinner = document.getElementById("loading-spinner");
  const themeToggle = document.getElementById("theme-toggle");

  let lastIndex = -1;

  // Display total quotes
  quoteCount.textContent = `Total Quotes: ${quotes.length}`;

  // Function to get random gradient
  function randomGradient() {
    const colors = [
      ["#74ebd5", "#9face6"],
      ["#ff9a9e", "#fad0c4"],
      ["#a1c4fd", "#c2e9fb"],
      ["#fbc2eb", "#a6c1ee"],
      ["#ffecd2", "#fcb69f"]
    ];
    const choice = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.background = `linear-gradient(135deg, ${choice[0]}, ${choice[1]})`;
  }

  // Function to show quote
  function showQuote() {
    spinner.classList.remove("hidden");
    quoteText.classList.remove("show");

    setTimeout(() => {
      let index;
      do {
        index = Math.floor(Math.random() * quotes.length);
      } while (index === lastIndex); // Prevent same quote twice in a row
      lastIndex = index;

      const quote = quotes[index];
      quoteText.textContent = `"${quote.text}"`;
      quoteAuthor.textContent = `— ${quote.author}`;
      quoteCategory.textContent = `Category: ${quote.category}`;

      spinner.classList.add("hidden");
      quoteText.classList.add("show");

      randomGradient();
    }, 600); // Delay for spinner effect
  }

  // Copy Quote
  copyBtn.addEventListener("click", () => {
    const textToCopy = `${quoteText.textContent} ${quoteAuthor.textContent}`;
    navigator.clipboard.writeText(textToCopy).then(() => {
      alert("Quote copied to clipboard!");
    });
  });

  // Tweet Quote
  tweetBtn.addEventListener("click", () => {
    const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(quoteText.textContent + " " + quoteAuthor.textContent)}`;
    window.open(tweetUrl, "_blank");
  });

  // Theme Toggle
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    themeToggle.textContent = isDark ? "☀️" : "🌙";
    localStorage.setItem("theme", isDark ? "dark" : "light");
  });

  // Load saved theme
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️";
  }

  // Event Listener for new quote
  newQuoteBtn.addEventListener("click", showQuote);

  // Show first quote on load
  showQuote();
});
