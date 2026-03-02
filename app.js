const FOODIES_STORAGE_KEYS = {
  restaurants: "foodiesguide_restaurants_cache",
  reservation: "foodiesguide_last_reservation",
};

const TRANSLATIONS = {
  fr: {
    "brand.tagline": "Trouve ton restaurant à Ottawa",
    "nav.home": "Accueil",
    "nav.restaurants": "Restaurants",
    "nav.menu": "Menu",
    "nav.contact": "Contact Us",
    "nav.orderNow": "Order Now",
    "home.heroTitle": "Découvre les meilleurs restaurants d'Ottawa",
    "home.heroSubtitle": "Recherche, sélection et réservation en quelques clics",
    "home.searchPlaceholder": "Rechercher par nom de restaurant ou cuisine...",
    "home.search": "Rechercher",
    "home.whyTitle": "Pourquoi choisir FoodiesGuide ?",
    "home.feature1Title": "Filtres alimentaires",
    "home.feature1Text": "Trouve facilement des restaurants qui respectent tes préférences: Halal, Vegan, Vegetarian et plus.",
    "home.feature2Title": "Favoris locaux",
    "home.feature2Text": "Explore des adresses authentiques dans tous les quartiers d'Ottawa, appréciées par les habitants.",
    "home.feature3Title": "Budget étudiant",
    "home.feature3Text": "Des options accessibles avec des prix clairs pour les étudiants.",
    "restaurants.title": "Menu & Services à Ottawa",
    "restaurants.subtitle": "Toutes les adresses disponibles via API + filtres pour réserver facilement.",
    "restaurants.searchPlaceholder": "Rechercher par nom, cuisine ou quartier...",
    "restaurants.filter": "Filtrer",
    "restaurants.loading": "Chargement des restaurants...",
    "restaurants.found": "{count} restaurant(s) trouvé(s) à Ottawa.",
    "restaurants.showing": "{shown} sur {total} restaurant(s) affichés.",
    "restaurants.none": "Aucun résultat",
    "restaurants.tryAnother": "Essaie un autre mot-clé.",
    "restaurants.loadMore": "Voir plus de restaurants",
    "services.filterAll": "Tous",
    "reviews.title": "Avis clients",
    "restaurant.about": "À propos",
    "restaurant.features": "Caractéristiques & Services",
    "restaurant.info": "Infos restaurant",
    "restaurant.address": "Adresse",
    "restaurant.viewMap": "Voir sur la carte",
    "restaurant.phone": "Téléphone",
    "restaurant.hours": "Heures",
    "restaurant.priceRange": "Gamme de prix",
    "restaurant.reserve": "Faire une réservation",
    "restaurant.newToOttawa": "Nouveau à Ottawa ?",
    "restaurant.noteBody": " Ce restaurant offre un étiquetage alimentaire clair et un accueil pour tous.",
    "restaurant.minLeadTime": "Délai minimum de réservation: 24h.",
    "reservation.title": "Faire une réservation",
    "reservation.yourInfo": "Vos informations",
    "reservation.fullName": "Nom complet",
    "reservation.email": "Email",
    "reservation.phone": "Téléphone",
    "reservation.details": "Détails de la réservation",
    "reservation.date": "Date",
    "reservation.time": "Heure",
    "reservation.selectTime": "Choisir une heure",
    "reservation.guests": "Nombre de personnes",
    "reservation.specialRequests": "Demandes spéciales (optionnel)",
    "reservation.confirm": "Confirmer la réservation",
    "reservation.summary": "Résumé",
    "reservation.restaurant": "Restaurant",
    "reservation.cuisine": "Cuisine",
    "reservation.address": "Adresse",
    "reservation.guestsLabel": "Personnes",
    "reservation.note": "Note:",
    "reservation.noteBody": " Arrivez 10 minutes en avance. Contactez le restaurant pour annuler ou modifier.",
    "reservation.availableSlots": "Créneaux disponibles",
    "reservation.slotLegend": "Vert = disponible, jaune = limité, rouge = complet.",
    "reservation.estimateLabel": "Estimation automatique",
    "reservation.estimateNote": "Calculé selon le service, le nombre de personnes et le créneau.",
    "confirmation.title": "Réservation confirmée !",
    "confirmation.emailSent": "Un email de confirmation a été envoyé à",
    "confirmation.details": "Détails de la réservation",
    "confirmation.guestCount": "Nombre de personnes",
    "confirmation.reservationUnder": "Réservation au nom de",
    "confirmation.specialRequests": "Demandes spéciales",
    "confirmation.restaurantContact": "Contact du restaurant",
    "contact.title": "Contact & FAQ",
    "contact.subtitle": "Informations claires pour réserver sans stress.",
    "contact.forDaniel": "Pour Daniel (budget + grand groupe)",
    "contact.danielText": "Demandez un devis personnalisé pour 20+ invités et téléchargez notre menu détaillé (plats, portions, délais).",
    "contact.downloadMenu": "Télécharger le menu PDF",
    "contact.forNadia": "Pour Nadia (clarté + simplicité)",
    "contact.nadiaText": "Réservez plusieurs services consécutifs et consultez clairement les règles d'annulation.",
    "contact.cancelPolicy": "Politique d'annulation:",
    "contact.cancelPolicyBody": "annulation gratuite jusqu'à 24h avant.",
    "faq.q1": "Quel est le délai minimum de réservation ?",
    "faq.a1": "Selon le service: de 24h à 72h. L'information est affichée sur chaque package.",
    "faq.q2": "Que se passe-t-il en cas de retard ?",
    "faq.a2": "Un retard de 15 minutes est toléré. Au-delà, le créneau peut être réduit.",
    "faq.q3": "Puis-je réserver plusieurs services à la suite ?",
    "faq.a3": "Oui, indiquez-le dans les demandes spéciales ou contactez notre équipe.",
    "common.yourEmail": "votre email",
    "common.none": "Aucune",
  },
  en: {
    "brand.tagline": "Find your restaurant in Ottawa",
    "nav.home": "Home",
    "nav.restaurants": "Restaurants",
    "nav.menu": "Menu",
    "nav.contact": "Contact Us",
    "nav.orderNow": "Order Now",
    "home.heroTitle": "Discover Ottawa's best restaurants",
    "home.heroSubtitle": "Search, select and reserve in a few clicks",
    "home.searchPlaceholder": "Search by restaurant name or cuisine...",
    "home.search": "Search",
    "home.whyTitle": "Why choose FoodiesGuide?",
    "home.feature1Title": "Dietary filters",
    "home.feature1Text": "Easily find restaurants matching your preferences: Halal, Vegan, Vegetarian and more.",
    "home.feature2Title": "Local favorites",
    "home.feature2Text": "Explore authentic spots across Ottawa neighborhoods, loved by locals.",
    "home.feature3Title": "Student budget",
    "home.feature3Text": "Affordable choices with clear pricing for students.",
    "restaurants.title": "Menu & Services in Ottawa",
    "restaurants.subtitle": "All available places via API + filters for easy booking.",
    "restaurants.searchPlaceholder": "Search by name, cuisine, or area...",
    "restaurants.filter": "Filter",
    "restaurants.loading": "Loading restaurants...",
    "restaurants.found": "{count} restaurant(s) found in Ottawa.",
    "restaurants.showing": "Showing {shown} of {total} restaurant(s).",
    "restaurants.none": "No results",
    "restaurants.tryAnother": "Try another keyword.",
    "restaurants.loadMore": "Load more restaurants",
    "services.filterAll": "All",
    "reviews.title": "Customer reviews",
    "restaurant.about": "About",
    "restaurant.features": "Features & Amenities",
    "restaurant.info": "Restaurant Info",
    "restaurant.address": "Address",
    "restaurant.viewMap": "View on map",
    "restaurant.phone": "Phone",
    "restaurant.hours": "Hours",
    "restaurant.priceRange": "Price range",
    "restaurant.reserve": "Make a reservation",
    "restaurant.newToOttawa": "New to Ottawa?",
    "restaurant.noteBody": " This restaurant offers clear dietary labels and welcoming service for all guests.",
    "restaurant.minLeadTime": "Minimum booking lead time: 24h.",
    "reservation.title": "Make a reservation",
    "reservation.yourInfo": "Your information",
    "reservation.fullName": "Full name",
    "reservation.email": "Email",
    "reservation.phone": "Phone number",
    "reservation.details": "Reservation details",
    "reservation.date": "Date",
    "reservation.time": "Time",
    "reservation.selectTime": "Select time",
    "reservation.guests": "Number of guests",
    "reservation.specialRequests": "Special requests (optional)",
    "reservation.confirm": "Confirm reservation",
    "reservation.summary": "Summary",
    "reservation.restaurant": "Restaurant",
    "reservation.cuisine": "Cuisine",
    "reservation.address": "Address",
    "reservation.guestsLabel": "Guests",
    "reservation.note": "Note:",
    "reservation.noteBody": " Please arrive 10 minutes early. Contact the restaurant to cancel or modify.",
    "reservation.availableSlots": "Available slots",
    "reservation.slotLegend": "Green = available, yellow = limited, red = full.",
    "reservation.estimateLabel": "Automatic estimate",
    "reservation.estimateNote": "Calculated based on service, guests and selected slot.",
    "confirmation.title": "Reservation confirmed!",
    "confirmation.emailSent": "We sent a confirmation email to",
    "confirmation.details": "Reservation details",
    "confirmation.guestCount": "Number of guests",
    "confirmation.reservationUnder": "Reservation under",
    "confirmation.specialRequests": "Special requests",
    "confirmation.restaurantContact": "Restaurant contact",
    "contact.title": "Contact & FAQ",
    "contact.subtitle": "Clear information for stress-free booking.",
    "contact.forDaniel": "For Daniel (budget + large groups)",
    "contact.danielText": "Request a custom quote for 20+ guests and download our detailed menu (dishes, portions, lead times).",
    "contact.downloadMenu": "Download menu PDF",
    "contact.forNadia": "For Nadia (clarity + simplicity)",
    "contact.nadiaText": "Book multiple consecutive services and review cancellation rules clearly.",
    "contact.cancelPolicy": "Cancellation policy:",
    "contact.cancelPolicyBody": "free cancellation up to 24h before.",
    "faq.q1": "What is the minimum booking lead time?",
    "faq.a1": "Depending on service: from 24h to 72h. This is displayed on each package.",
    "faq.q2": "What happens in case of delay?",
    "faq.a2": "A 15-minute delay is tolerated. Beyond that, the slot may be reduced.",
    "faq.q3": "Can I book several services back-to-back?",
    "faq.a3": "Yes, mention it in special requests or contact our team.",
    "common.yourEmail": "your email",
    "common.none": "None",
  },
};

const FALLBACK_RESTAURANTS = [
  {
    id: "plant-power-kitchen",
    name: "Plant Power Kitchen",
    cuisine: "Vegan",
    tags: ["Vegan", "Vegetarian"],
    rating: 4.9,
    address: "345 Wellington St W, Ottawa, ON K1A 0A6",
    phone: "(613) 555-0134",
    hours: "11:00 AM - 9:00 PM",
    price: "$$",
    image:
      "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=1600&q=80",
    about:
      "Entirely plant-based menu featuring comfort food favorites. Proving vegan food can be indulgent and satisfying.",
    amenities: ["Dine-in", "Takeout", "Craft Beer", "Weekend Brunch", "Instagram Worthy"],
    mapUrl: "https://www.google.com/maps/search/?api=1&query=345+Wellington+St+W+Ottawa",
  },
  {
    id: "noor-halal-grill",
    name: "Noor Halal Grill",
    cuisine: "Pakistani",
    tags: ["Halal", "Vegetarian"],
    rating: 4.8,
    address: "1524 Merivale Rd, Ottawa, ON K2G 3J6",
    phone: "(613) 555-0131",
    hours: "12:00 PM - 11:00 PM",
    price: "$",
    image:
      "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&w=1600&q=80",
    about:
      "Traditional Pakistani and Indian flavors with 100% halal meat. Generous portions at student-friendly prices.",
    amenities: ["Dine-in", "Takeout", "Family Friendly", "Late Hours"],
    mapUrl: "https://www.google.com/maps/search/?api=1&query=1524+Merivale+Rd+Ottawa",
  },
  {
    id: "green-bowl-cafe",
    name: "Green Bowl Cafe",
    cuisine: "Healthy / Vegan",
    tags: ["Vegan", "Gluten-Free"],
    rating: 4.6,
    address: "124 Bank St, Ottawa, ON K1P 5N7",
    phone: "(613) 555-0124",
    hours: "10:00 AM - 8:00 PM",
    price: "$$",
    image:
      "https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?auto=format&fit=crop&w=1600&q=80",
    about:
      "Fresh bowls, smoothies, and healthy comfort food with clear dietary labeling.",
    amenities: ["Dine-in", "Takeout", "Vegan Options", "Student Deals"],
    mapUrl: "https://www.google.com/maps/search/?api=1&query=124+Bank+St+Ottawa",
  },
  {
    id: "shawarma-palace-rideau",
    name: "Shawarma Palace",
    cuisine: "Middle Eastern",
    tags: ["Halal", "Takeout"],
    rating: 4.7,
    address: "464 Rideau St, Ottawa, ON K1N 5Z3",
    phone: "(613) 789-9533",
    hours: "11:00 AM - 2:00 AM",
    price: "$",
    image:
      "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=1600&q=80",
    about: "Popular local spot for halal shawarma plates and wraps with generous portions.",
    amenities: ["Dine-in", "Takeout", "Late Hours"],
    mapUrl: "https://www.google.com/maps/search/?api=1&query=464+Rideau+St+Ottawa",
  },
  {
    id: "pure-kitchen-elgin",
    name: "Pure Kitchen Elgin",
    cuisine: "Vegetarian",
    tags: ["Vegetarian", "Vegan"],
    rating: 4.6,
    address: "340 Elgin St, Ottawa, ON K2P 1M5",
    phone: "(613) 440-9595",
    hours: "11:30 AM - 10:00 PM",
    price: "$$",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1600&q=80",
    about: "Comforting vegetarian menu with plenty of vegan options and fresh local ingredients.",
    amenities: ["Dine-in", "Takeout", "Vegan Options", "Brunch"],
    mapUrl: "https://www.google.com/maps/search/?api=1&query=340+Elgin+St+Ottawa",
  },
  {
    id: "coconut-lagoon",
    name: "Coconut Lagoon",
    cuisine: "South Indian",
    tags: ["Vegetarian", "Fine Dining"],
    rating: 4.7,
    address: "853 St Laurent Blvd, Ottawa, ON K1K 3B1",
    phone: "(613) 742-4444",
    hours: "5:00 PM - 10:00 PM",
    price: "$$$",
    image:
      "https://images.unsplash.com/photo-1517244683847-7456b63c5969?auto=format&fit=crop&w=1600&q=80",
    about: "Refined South Indian cuisine with bold spices and modern presentation.",
    amenities: ["Dine-in", "Reservations", "Vegetarian Options"],
    mapUrl: "https://www.google.com/maps/search/?api=1&query=853+St+Laurent+Blvd+Ottawa",
  },
  {
    id: "falafel-scoop",
    name: "Falafel Scoop",
    cuisine: "Middle Eastern",
    tags: ["Vegan", "Vegetarian", "Halal"],
    rating: 4.5,
    address: "1 York St, Ottawa, ON K1N 5S7",
    phone: "(613) 695-0001",
    hours: "11:00 AM - 9:00 PM",
    price: "$",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1600&q=80",
    about: "Quick-service falafel and mezze bowls with vegan-friendly ingredients.",
    amenities: ["Takeout", "Dine-in", "Student Deals"],
    mapUrl: "https://www.google.com/maps/search/?api=1&query=1+York+St+Ottawa",
  },
  {
    id: "sansotei-ramen-ottawa",
    name: "Sansotei Ramen",
    cuisine: "Japanese",
    tags: ["Noodles", "Vegetarian Options"],
    rating: 4.6,
    address: "153 Bank St, Ottawa, ON K1P 5N7",
    phone: "(613) 695-1717",
    hours: "11:30 AM - 10:00 PM",
    price: "$$",
    image:
      "https://images.unsplash.com/photo-1557872943-16a5ac26437e?auto=format&fit=crop&w=1600&q=80",
    about: "Signature tonkotsu ramen with rich broths and vegetarian alternatives.",
    amenities: ["Dine-in", "Takeout"],
    mapUrl: "https://www.google.com/maps/search/?api=1&query=153+Bank+St+Ottawa",
  },
  {
    id: "thai-coconut",
    name: "Thai Coconut",
    cuisine: "Thai",
    tags: ["Vegan Options", "Gluten-Free"],
    rating: 4.4,
    address: "208 Somerset St W, Ottawa, ON K2P 0J4",
    phone: "(613) 237-8424",
    hours: "11:00 AM - 10:00 PM",
    price: "$$",
    image:
      "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=1600&q=80",
    about: "Flavorful curries and stir-fries with flexible dietary substitutions.",
    amenities: ["Dine-in", "Takeout", "Delivery"],
    mapUrl: "https://www.google.com/maps/search/?api=1&query=208+Somerset+St+W+Ottawa",
  },
  {
    id: "laheeb-grill",
    name: "Laheeb Grill",
    cuisine: "Lebanese",
    tags: ["Halal", "Grill"],
    rating: 4.5,
    address: "309 Dalhousie St, Ottawa, ON K1N 7E8",
    phone: "(613) 680-8002",
    hours: "12:00 PM - 11:00 PM",
    price: "$",
    image:
      "https://images.unsplash.com/photo-1526318896980-cf78c088247c?auto=format&fit=crop&w=1600&q=80",
    about: "Charcoal grilled halal meats, wraps, and platters in downtown Ottawa.",
    amenities: ["Dine-in", "Takeout", "Late Hours"],
    mapUrl: "https://www.google.com/maps/search/?api=1&query=309+Dalhousie+St+Ottawa",
  },
  {
    id: "aahar-authentic-indian",
    name: "Aahar Authentic Indian",
    cuisine: "Indian",
    tags: ["Vegetarian", "Halal Options"],
    rating: 4.4,
    address: "1573 Alta Vista Dr, Ottawa, ON K1G 0G8",
    phone: "(613) 739-9000",
    hours: "11:30 AM - 10:00 PM",
    price: "$$",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1600&q=80",
    about: "Indian classics with a wide vegetarian selection and rich regional dishes.",
    amenities: ["Dine-in", "Takeout", "Family Friendly"],
    mapUrl: "https://www.google.com/maps/search/?api=1&query=1573+Alta+Vista+Dr+Ottawa",
  },
];

const OTTAWA_RESTAURANT_QUERIES = [
  "restaurants in Ottawa",
  "halal restaurants in Ottawa",
  "vegan restaurants in Ottawa",
  "vegetarian restaurants in Ottawa",
  "cafes in Ottawa",
];

function slugify(value) {
  return (value || "restaurant")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

function formatAddress(item) {
  return item.display_name || "Ottawa, ON";
}

function normalizeNominatimRestaurant(item, index) {
  const name = item.name || item.display_name?.split(",")[0] || `Restaurant ${index + 1}`;
  const id = slugify(`${name}-${item.place_id || index}`);
  const imageOptions = [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1600&q=80",
  ];

  return {
    id,
    name,
    cuisine: "Restaurant",
    tags: ["Ottawa", "Local"],
    rating: Number((4 + (index % 10) / 10).toFixed(1)),
    address: formatAddress(item),
    phone: "Non disponible",
    hours: "Heures variables",
    price: "$$",
    image: imageOptions[index % imageOptions.length],
    about: "Restaurant découvert via l'API OpenStreetMap (Nominatim).",
    amenities: ["Dine-in", "Takeout"],
    mapUrl: `https://www.openstreetmap.org/?mlat=${item.lat}&mlon=${item.lon}#map=18/${item.lat}/${item.lon}`,
  };
}

async function fetchOttawaRestaurants() {
  try {
    const settled = await Promise.allSettled(
      OTTAWA_RESTAURANT_QUERIES.map(async (query) => {
        const endpoint = `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=80&q=${encodeURIComponent(
          query,
        )}`;
        const response = await fetch(endpoint, {
          headers: {
            Accept: "application/json",
            "Accept-Language": "en",
          },
        });
        if (!response.ok) throw new Error(`API not available (${query})`);
        return response.json();
      }),
    );

    const apiRestaurants = settled
      .filter((result) => result.status === "fulfilled")
      .flatMap((result) => (Array.isArray(result.value) ? result.value : []))
      .map(normalizeNominatimRestaurant);

    const map = new Map();
    [...FALLBACK_RESTAURANTS, ...apiRestaurants].forEach((restaurant) => {
      const dedupeKey = slugify(`${restaurant.name}-${restaurant.address}`);
      if (!map.has(dedupeKey)) map.set(dedupeKey, restaurant);
    });

    const restaurants = Array.from(map.values()).sort((a, b) => {
      const ratingDelta = (b.rating || 0) - (a.rating || 0);
      if (ratingDelta !== 0) return ratingDelta;
      return String(a.name).localeCompare(String(b.name));
    });

    if (!restaurants.length) throw new Error("No restaurant results");

    localStorage.setItem(FOODIES_STORAGE_KEYS.restaurants, JSON.stringify(restaurants));
    return restaurants;
  } catch (_error) {
    const cached = localStorage.getItem(FOODIES_STORAGE_KEYS.restaurants);
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch (_parseError) {
        return FALLBACK_RESTAURANTS;
      }
    }
    return FALLBACK_RESTAURANTS;
  }
}

function getQueryParam(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name) || "";
}

function getCurrentLang() {
  const lang = getQueryParam("lang");
  return lang === "en" ? "en" : "fr";
}

function t(key, vars = {}) {
  const lang = getCurrentLang();
  const text = TRANSLATIONS[lang]?.[key] || TRANSLATIONS.fr[key] || key;
  return Object.keys(vars).reduce((acc, varName) => acc.replace(`{${varName}}`, String(vars[varName])), text);
}

function withLang(url) {
  if (!url) return url;

  const hashIndex = url.indexOf("#");
  const hash = hashIndex >= 0 ? url.slice(hashIndex) : "";
  const withoutHash = hashIndex >= 0 ? url.slice(0, hashIndex) : url;

  const queryIndex = withoutHash.indexOf("?");
  const path = queryIndex >= 0 ? withoutHash.slice(0, queryIndex) : withoutHash;
  const query = queryIndex >= 0 ? withoutHash.slice(queryIndex + 1) : "";

  const params = new URLSearchParams(query);
  params.set("lang", getCurrentLang());

  const queryString = params.toString();
  return `${path}${queryString ? `?${queryString}` : ""}${hash}`;
}

function applyTranslations() {
  document.documentElement.lang = getCurrentLang();

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    if (key) node.textContent = t(key);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    const key = node.dataset.i18nPlaceholder;
    if (key) node.setAttribute("placeholder", t(key));
  });

  const guestsSelect = document.querySelector('select[name="guests"]');
  if (guestsSelect) {
    Array.from(guestsSelect.options).forEach((option, index) => {
      const count = index + 2;
      option.textContent = getCurrentLang() === "en" ? `${count} Guests` : `${count} Personnes`;
    });
  }
}

function initLanguageSwitcher() {
  const switcher = document.getElementById("lang-switcher");
  if (!switcher) return;
  const lang = getCurrentLang();

  switcher.querySelectorAll("button[data-lang]").forEach((button) => {
    button.classList.toggle("active", button.dataset.lang === lang);
    button.addEventListener("click", () => {
      const next = button.dataset.lang === "en" ? "en" : "fr";
      const params = new URLSearchParams(window.location.search);
      params.set("lang", next);
      window.location.search = params.toString();
    });
  });

  document.querySelectorAll('a[href$=".html"], a[href*=".html?"]').forEach((link) => {
    const href = link.getAttribute("href");
    if (!href || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("#")) return;
    link.setAttribute("href", withLang(href));
  });
}

function restaurantCardTemplate(restaurant) {
  const tags = (restaurant.tags || []).join(" · ");
  return `
    <a class="restaurant-tile tile-enter" style="--tile-index:${restaurant.renderIndex || 0}" href="${withLang(
      `restaurant.html?id=${encodeURIComponent(restaurant.id)}`,
    )}">
      <img src="${restaurant.image}" alt="${restaurant.name}" />
      <div class="content">
        <h3>${restaurant.name}</h3>
        <p class="subtle">${restaurant.cuisine}${tags ? ` · ${tags}` : ""}</p>
        <span class="badge">⭐ ${restaurant.rating ?? "N/A"}</span>
      </div>
    </a>
  `;
}

function debounce(callback, wait = 180) {
  let timeoutId;
  return (...args) => {
    window.clearTimeout(timeoutId);
    timeoutId = window.setTimeout(() => callback(...args), wait);
  };
}

async function initRestaurantsPage() {
  const list = document.getElementById("restaurants-list");
  if (!list) return;

  const form = document.getElementById("restaurants-search-form");
  const input = document.getElementById("restaurants-search-input");
  const status = document.getElementById("restaurants-status");
  const loadMoreBtn = document.getElementById("restaurants-load-more");

  const PAGE_SIZE = 12;

  const restaurants = await fetchOttawaRestaurants();
  const initialQ = getQueryParam("q").trim().toLowerCase();
  if (input) input.value = getQueryParam("q");

  let filteredRestaurants = restaurants;
  let visibleCount = 0;

  function updateStatus() {
    if (!status) return;
    const shown = Math.min(visibleCount, filteredRestaurants.length);
    status.textContent = t("restaurants.showing", {
      shown,
      total: filteredRestaurants.length,
    });
  }

  function toggleLoadMore() {
    if (!loadMoreBtn) return;
    const hasMore = visibleCount < filteredRestaurants.length;
    loadMoreBtn.hidden = !hasMore;
    loadMoreBtn.textContent = t("restaurants.loadMore");
  }

  const render = (q) => {
    const query = q.trim().toLowerCase();
    filteredRestaurants = restaurants.filter((restaurant) => {
      const haystack = [
        restaurant.name,
        restaurant.cuisine,
        restaurant.address,
        ...(restaurant.tags || []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    });

    visibleCount = Math.min(PAGE_SIZE, filteredRestaurants.length);
    updateStatus();
    toggleLoadMore();

    if (!filteredRestaurants.length) {
      list.innerHTML = `<article class="card"><h3>${t("restaurants.none")}</h3><p class="subtle">${t("restaurants.tryAnother")}</p></article>`;
      if (loadMoreBtn) loadMoreBtn.hidden = true;
      return;
    }

    const visibleRestaurants = filteredRestaurants.slice(0, visibleCount);
    list.innerHTML = visibleRestaurants
      .map((restaurant, index) => restaurantCardTemplate({ ...restaurant, renderIndex: index }))
      .join("");
  };

  render(initialQ);

  if (form && input) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const value = input.value.trim();
      const nextUrl = value
        ? `restaurants.html?q=${encodeURIComponent(value)}&lang=${encodeURIComponent(getCurrentLang())}`
        : `restaurants.html?lang=${encodeURIComponent(getCurrentLang())}`;
      window.history.replaceState({}, "", nextUrl);
      render(value);
    });

    input.addEventListener(
      "input",
      debounce(() => {
        const value = input.value.trim();
        const nextUrl = value
          ? `restaurants.html?q=${encodeURIComponent(value)}&lang=${encodeURIComponent(getCurrentLang())}`
          : `restaurants.html?lang=${encodeURIComponent(getCurrentLang())}`;
        window.history.replaceState({}, "", nextUrl);
        render(value);
      }),
    );
  }

  if (loadMoreBtn) {
    loadMoreBtn.addEventListener("click", () => {
      visibleCount = Math.min(visibleCount + PAGE_SIZE, filteredRestaurants.length);
      const visibleRestaurants = filteredRestaurants.slice(0, visibleCount);
      list.innerHTML = visibleRestaurants
        .map((restaurant, index) => restaurantCardTemplate({ ...restaurant, renderIndex: index }))
        .join("");
      updateStatus();
      toggleLoadMore();
    });
  }
}

function initServiceFilters() {
  const wrapper = document.getElementById("service-filters");
  if (!wrapper) return;

  const cards = Array.from(document.querySelectorAll("#services-grid .service-card"));
  wrapper.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const filter = target.dataset.serviceFilter;
    if (!filter) return;

    wrapper.querySelectorAll(".filter-btn").forEach((btn) => btn.classList.remove("active"));
    target.classList.add("active");

    cards.forEach((card) => {
      const tags = (card.dataset.tags || "").toLowerCase();
      const visible = filter === "all" || tags.includes(filter);
      card.style.display = visible ? "block" : "none";
    });
  });
}

function setText(id, value) {
  const node = document.getElementById(id);
  if (node) node.textContent = value ?? "";
}

function setHref(id, value) {
  const node = document.getElementById(id);
  if (node && value) node.href = value;
}

async function initRestaurantDetailsPage() {
  const container = document.getElementById("restaurant-details-page");
  if (!container) return;

  const restaurants = await fetchOttawaRestaurants();
  const restaurantId = getQueryParam("id");
  const restaurant =
    restaurants.find((item) => item.id === restaurantId) || restaurants[0] || FALLBACK_RESTAURANTS[0];

  document.title = `FoodiesGuide | ${restaurant.name}`;
  const cover = document.getElementById("restaurant-cover");
  if (cover) {
    cover.src = restaurant.image;
    cover.alt = restaurant.name;
  }

  setText("restaurant-name", restaurant.name);
  setText("restaurant-cuisine", restaurant.cuisine);
  setText("restaurant-rating", `⭐ ${restaurant.rating ?? "N/A"}`);
  setText("restaurant-about", restaurant.about);
  setText("restaurant-address", restaurant.address);
  setText("restaurant-phone", restaurant.phone);
  setText("restaurant-hours", restaurant.hours);
  setText("restaurant-price", restaurant.price);

  setHref("restaurant-map-link", restaurant.mapUrl);
  setHref("restaurant-phone-link", `tel:${(restaurant.phone || "").replace(/[^+\d]/g, "")}`);
  setHref("reservation-link", withLang(`reservation.html?id=${encodeURIComponent(restaurant.id)}`));

  const tags = document.getElementById("restaurant-tags");
  if (tags) {
    tags.innerHTML = (restaurant.tags || []).map((tag) => `<span class="badge">${tag}</span>`).join(" ");
  }

  const amenities = document.getElementById("restaurant-amenities");
  if (amenities) {
    amenities.innerHTML = (restaurant.amenities || [])
      .map((item) => `<div class="list-item">• ${item}</div>`)
      .join("");
  }
}

async function initReservationPage() {
  const form = document.getElementById("reservation-form");
  if (!form) return;

  const restaurants = await fetchOttawaRestaurants();
  const restaurantId = getQueryParam("id");
  const restaurant =
    restaurants.find((item) => item.id === restaurantId) || restaurants[0] || FALLBACK_RESTAURANTS[0];

  setText("reservation-restaurant-name", restaurant.name);
  setText("summary-restaurant", restaurant.name);
  setText("summary-cuisine", restaurant.cuisine);
  setText("summary-address", restaurant.address);

  const timeSelect = form.querySelector('select[name="time"]');
  const slotGrid = document.getElementById("slot-grid");
  const estimateNode = document.getElementById("reservation-estimate");
  const stickyReserve = document.getElementById("sticky-reserve-btn");

  const slots = [
    { time: "11:00", status: "available" },
    { time: "12:30", status: "limited" },
    { time: "14:00", status: "full" },
    { time: "17:30", status: "available" },
    { time: "19:00", status: "limited" },
    { time: "20:30", status: "available" },
  ];

  if (timeSelect) {
    timeSelect.innerHTML = `<option value="">${t("reservation.selectTime")}</option>`;
    slots
      .filter((slot) => slot.status !== "full")
      .forEach((slot) => {
        const option = document.createElement("option");
        option.value = slot.time;
        option.textContent = slot.time;
        timeSelect.appendChild(option);
      });
  }

  if (slotGrid) {
    slotGrid.innerHTML = slots
      .map((slot) => {
        const cls =
          slot.status === "available"
            ? "slot-btn slot-available"
            : slot.status === "limited"
            ? "slot-btn slot-limited"
            : "slot-btn slot-full";
        return `<button type="button" class="${cls}" data-time="${slot.time}" ${
          slot.status === "full" ? "disabled" : ""
        }>${slot.time}</button>`;
      })
      .join("");

    slotGrid.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLButtonElement)) return;
      const selectedTime = target.dataset.time;
      if (!selectedTime || target.disabled) return;
      slotGrid.querySelectorAll(".slot-btn").forEach((btn) => btn.classList.remove("active"));
      target.classList.add("active");
      if (timeSelect) timeSelect.value = selectedTime;
      updateEstimate();
    });
  }

  function parseGuestCount(value) {
    const match = String(value || "").match(/\d+/);
    return match ? Number(match[0]) : 2;
  }

  function getBasePricePerPerson() {
    const text = `${restaurant.cuisine} ${(restaurant.tags || []).join(" ")}`.toLowerCase();
    if (text.includes("vegan")) return 26;
    if (text.includes("vegetarian")) return 29;
    return 34;
  }

  function updateEstimate() {
    if (!estimateNode) return;
    const guests = parseGuestCount(form.guests.value);
    const base = getBasePricePerPerson();
    const slot = slots.find((item) => item.time === form.time.value);
    const surcharge = slot?.status === "limited" ? 3 : 0;
    const total = guests * (base + surcharge);
    estimateNode.textContent = `$${total} (${guests} x $${base}${surcharge ? ` + $${surcharge}` : ""})`;
  }

  form.guests.addEventListener("change", updateEstimate);
  form.time.addEventListener("change", updateEstimate);
  updateEstimate();

  if (stickyReserve) {
    stickyReserve.addEventListener("click", () => form.requestSubmit());
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const payload = {
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
      cuisine: restaurant.cuisine,
      restaurantAddress: restaurant.address,
      restaurantPhone: restaurant.phone,
      fullName: form.fullName.value,
      email: form.email.value,
      phone: form.phone.value,
      date: form.date.value,
      time: form.time.value,
      guests: form.guests.value,
      specialRequests: form.specialRequests.value,
      createdAt: new Date().toISOString(),
    };

    try {
      await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch (_error) {
      // fallback to local only
    }

    localStorage.setItem(FOODIES_STORAGE_KEYS.reservation, JSON.stringify(payload));
    window.location.href = withLang("confirmation.html");
  });
}

function formatDate(value) {
  if (!value) return "-";
  const date = new Date(`${value}T12:00:00`);
  return date.toLocaleDateString(getCurrentLang() === "en" ? "en-CA" : "fr-CA", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function initConfirmationPage() {
  const wrapper = document.getElementById("confirmation-page");
  if (!wrapper) return;

  const raw = localStorage.getItem(FOODIES_STORAGE_KEYS.reservation);
  if (!raw) {
    setText("confirmation-email", t("common.yourEmail"));
    return;
  }

  let reservation;
  try {
    reservation = JSON.parse(raw);
  } catch (_error) {
    return;
  }

  setText("confirmation-email", reservation.email || t("common.yourEmail"));
  setText("confirmation-restaurant", reservation.restaurantName);
  setText("confirmation-cuisine", reservation.cuisine);
  setText("confirmation-date", formatDate(reservation.date));
  setText("confirmation-time", reservation.time || "-");
  setText("confirmation-guests", reservation.guests || "-");
  setText("confirmation-name", reservation.fullName || "-");
  setText("confirmation-phone", reservation.phone || "-");
  setText("confirmation-requests", reservation.specialRequests || t("common.none"));
  setText("confirmation-address", reservation.restaurantAddress || "Ottawa, ON");
  setText("confirmation-contact-phone", reservation.restaurantPhone || "N/A");

  const tel = (reservation.restaurantPhone || "").replace(/[^+\d]/g, "");
  setHref("confirmation-contact-link", tel ? `tel:${tel}` : "#");
}

function initHomeFilterChips() {
  const chipsContainer = document.getElementById("home-filter-chips");
  if (!chipsContainer) return;

  chipsContainer.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const filter = target.dataset.filter;
    if (!filter) return;
    window.location.href = `restaurants.html?q=${encodeURIComponent(filter)}&lang=${encodeURIComponent(getCurrentLang())}`;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  applyTranslations();
  initLanguageSwitcher();
  initHomeFilterChips();
  initServiceFilters();
  initRestaurantsPage();
  initRestaurantDetailsPage();
  initReservationPage();
  initConfirmationPage();
});
