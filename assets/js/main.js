initIsotopeFiltering();
//----------------- Search ------------------//
function searchItem() {
  let searchValue = document
    .getElementById("searchInput")
    .value.toLowerCase()
    .trim();

  if (searchValue === "") {
    alert("Please enter a search keyword.");
    return;
  }

  // Redirect to pages based on search
  if (searchValue === "colorsilk") {
    window.location.href = "colorsilk.html";
  } else if (searchValue === "ellips") {
    window.location.href = "ellips.html";
  } else if (searchValue === "eye") {
    window.location.href = "eye.html";
  } else {
    window.location.href =
      "search-result.html?q=" + encodeURIComponent(searchValue);
  }
}

// Search when Enter key is pressed
document
  .getElementById("searchInput")
  .addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
      searchItem();
    }
  });
//----------------add to cart---------------//
function addToCart(name, price, image) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.push({
    name: name,
    price: price,
    image: image,
    quantity: 1,
  });

  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Product added to cart");

  document.getElementById("cart-count").innerText = cart.length;
}

// Init Isotope Filtering

function initIsotopeFiltering() {
  if ($(".grid_sorting_button").length) {
    $(".grid_sorting_button").click(function () {
      $(".grid_sorting_button.active").removeClass("active");
      $(this).addClass("active");

      var selector = $(this).attr("data-filter");
      $(".product-grid").isotope({
        filter: selector,
        animationOption: {
          duration: 750,
          easing: "linear",
          queue: false,
        },
      });
      return false;
    });
  }
}

//----------------Language---------------//

function changeLanguage() {
  const language = document.getElementById("language").value;

  const translations = {
    en: {
      home: "Home",
      shop: "Shop",
      blog: "Blog",
      check: "Check",
      page: "Page",
      contact: "Contact",
    },
    kh: {
      home: "ទំព័រដើម",
      shop: "ហាង",
      blog: "ប្លុក",
      check: "ពិនិត្យមើល",
      page: "គេហទំព័រ",
      contact: "ទំនាក់ទំនង",
    },
  };

  document.getElementById("home").innerText = translations[language].home;

  document.getElementById("shop").innerText = translations[language].shop;
  document.getElementById("blog").innerText = translations[language].blog;
  document.getElementById("check").innerText = translations[language].check;
  document.getElementById("page").innerText = translations[language].page;
  document.getElementById("contact").innerText = translations[language].contact;
}
