// Contact form handler
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault(); // Stop page reload

  // Show confirmation message
  alert("✅ Thank you for your message! Vasuki P will get back to you soon.");

  // Reset the form fields
  this.reset();
});