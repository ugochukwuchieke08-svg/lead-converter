"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Search, SlidersHorizontal } from "lucide-react";
import { getCars, Car } from "@/services/carService";
import Navbar from "@/components/Navbar";



function formatPrice(price: number) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(price);
}

const CHRISTMAS_HERO_IMAGE =
  "https://res.cloudinary.com/du6e7pzwg/image/upload/v1796077893/Festive_Santa_Claus_Holding_Presents___Christmas_Wallpaper_and_PNG_Image_t9jz0u.jpg";

export default function Home() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeBrand, setActiveBrand] = useState("All");
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    async function loadCars() {
      try {
        const data = await getCars();
        setCars(data);
      } catch (error) {
        console.error("Failed to load cars:", error);
      } finally {
        setLoading(false);
      }
    }

    loadCars();
  }, []);

  const brands = useMemo(() => {
    const uniqueBrands = Array.from(
      new Set(cars.map((car) => car.brand).filter(Boolean))
    );

    return ["All", ...uniqueBrands];
  }, [cars]);

  const filteredCars = useMemo(() => {
    const query = search.toLowerCase().trim();

    return cars.filter((car) => {
      const matchesSearch =
        !query ||
        car.brand.toLowerCase().includes(query) ||
        car.model.toLowerCase().includes(query) ||
        `${car.year}`.includes(query);

      const matchesBrand =
        activeBrand === "All" ||
        car.brand.toLowerCase() === activeBrand.toLowerCase();

      return matchesSearch && matchesBrand;
    });

  
  }, [cars, search, activeBrand]);

  const displayedCars = showAll
    ? filteredCars
    : filteredCars.slice(0, 6);

  return (
    <main>
      {/* TOP BAR */}
      <div className="topBar christmasTopBar">
  <div className="christmasTopBarInner">
    <span className="christmasTopBarLabel">
      ✦ CHRISTMAS SPECIAL
    </span>

    <span className="christmasTopBarMessage">
      Celebrate the season with a car worth remembering.
    </span>

    <a href="/cars" className="christmasTopBarLink">
      Explore Collection <span>→</span>
    </a>
      </div>
    </div>

      {/* NAVBAR */}
     <Navbar />
{/* CHRISTMAS HERO */}
<section
  className="hero christmasHero"
  id="home"
  style={{
    backgroundImage: `url("${CHRISTMAS_HERO_IMAGE}")`,
  }}
>
  <div className="christmasHeroOverlay"></div>

  <div className="christmasHeroContent">

    <div className="christmasHeroBadge">
      ✦ CHRISTMAS SPECIAL
    </div>

    <h1>
      Celebrate Christmas
      <br />
      <span>In Style.</span>
    </h1>

    <p className="christmasHeroDescription">
      Find your perfect ride this festive season.
    </p>

    <div className="heroButtons">
      <a href="/cars" className="primaryButton christmasPrimaryButton">
        Explore Cars
        <ArrowRight size={19} />
      </a>

      <a href="#contact" className="secondaryButton christmasSecondaryButton">
        Contact Us
      </a>
    </div>

  </div>
</section>

{/* CHRISTMAS TRUST BAR */}
<section className="trustBar christmasTrustBar">
  <div>✓ Quality Vehicles</div>
  <div>✓ Fast Approval</div>
  <div>✓ No Hidden Fees</div>
  <div>✓ Trusted Service</div>
</section>
      {/* INVENTORY */}
      <section className="inventory" id="inventory">
        <div className="sectionHeader">
          <div>
            <p className="eyebrow">OUR COLLECTION</p>
            <h2>Latest Inventory</h2>
          </div>

          <a href="/cars" className="viewAll">
            View all cars
            <ArrowRight size={20} />
          </a>
        </div>

        {/* SEARCH + FILTERS */}
        <div className="inventoryControls">
          <div className="searchBox">
            <Search size={21} />
            <input
              type="text"
              placeholder="Search by brand or model..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setShowAll(true);
              }}
            />
          </div>

          <div className="brandFilters">
            <SlidersHorizontal
              size={19}
              className="filterIcon"
            />

            {brands.slice(0, 7).map((brand) => (
              <button
                key={brand}
                className={
                  activeBrand === brand
                    ? "brandButton active"
                    : "brandButton"
                }
                onClick={() => {
                  setActiveBrand(brand);
                  setShowAll(true);
                }}
              >
                {brand}
              </button>
            ))}
          </div>
        </div>

        {/* CARS */}
        {loading ? (
          <div className="loading">
            <p>Loading inventory...</p>
          </div>
        ) : filteredCars.length === 0 ? (
          <div className="emptyInventory">
            <h3>No vehicles found</h3>
            <p>
              Try searching for another brand or model.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setActiveBrand("All");
              }}
            >
              Clear filters
            </button>
          </div>
        ) : (
          <>
            <div className="carGrid">
              {displayedCars.map((car) => (
                <a
                  href={`/cars/${car.id}`}
                  className="carCard"
                  key={car.id}
                >
                 <div className="carImage">
  <span
    className={`carStatusBadge ${
      car.status === "sold" ? "sold" : "inStock"
    }`}
  >
    {car.status === "sold" ? "SOLD" : "IN STOCK"}
  </span>

  {car.images?.[0] ? (
    <img
      src={car.images[0]}
      alt={`${car.year} ${car.brand} ${car.model}`}
    />
  ) : (
    <div className="imagePlaceholder">
      No image available
    </div>
  )}
</div>

                  <div className="carInfo">
                    <p className="carYear">
                      {car.year} {car.brand}
                    </p>

                    <h3>{car.model}</h3>

                    <p className="carPrice">
                      {formatPrice(car.price)}
                    </p>

                    <div className="carDetails">
                      <span>View Details</span>
                      <ArrowRight size={19} />
                    </div>
                  </div>
                </a>
              ))}
            </div>

            <a href="/cars" className="inventoryMore">
              View All Cars
              <ArrowRight size={19} />
            </a>
          </>
        )}
      </section>

      {/* HOW IT WORKS */}
      <section className="process">
        <div className="processHeader">
          <p className="eyebrow">SIMPLE PROCESS</p>
          <h2>How It Works</h2>
        </div>

        <div className="processGrid">
          <Process
            number="01"
            title="Browse Cars"
            text="Explore our available vehicles."
          />

          <Process
            number="02"
            title="View Details"
            text="Check specifications and images."
          />

          <Process
            number="03"
            title="Contact Seller"
            text="Book a test drive or ask questions."
          />

          <Process
            number="04"
            title="Drive Away"
            text="Complete your purchase and drive home."
          />
        </div>
      </section>
{/* ABOUT */}
<section className="about" id="about">
  <div className="aboutText">
    <p className="eyebrow">ABOUT DANNYMOORE AUTOS</p>

    <h2>
      Straightforward deals.
      <br />
      Real value.
    </h2>

    <p>
      At Dannymoore Autos, we help you find the right car without
      stress, confusion, or hidden charges.
    </p>

    <p>
      Based in Lagos, we've built our reputation on trust, speed, and
      transparency. Whether you're buying your first car or upgrading,
      our goal is simple, get you behind the wheel quickly and
      confidently.
    </p>

    <p>
      No pressure. No unnecessary delays. Just straightforward deals.
    </p>
  </div>

 <div className="about-video">
  <video
    autoPlay
    muted
    loop
    playsInline
    controls
    style={{
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block",
    }}
  >
    <source
      src="https://res.cloudinary.com/du6e7pzwg/video/upload/v1774285888/VID-20260322-WA0005_de53rd.mp4"
      type="video/mp4"
    />
  </video>
</div>
</section>

      {/* CONTACT */}
      <section className="contact" id="contact">
        <p className="eyebrow">GET IN TOUCH</p>

        <h2>Ready to find your car?</h2>

        <p>
          Speak with DannyMoore Autos today and book a test drive.
        </p>

        <a href="https://wa.me/2348166952640" className="primaryButton">
          Contact Us
          <ArrowRight size={20} />
        </a>
      </section>

      <footer>
        <div className="logo">
          DANNYMOORE <span>AUTOS</span>
        </div>

        <p>© {new Date().getFullYear()} Dannymoore Autos Ltd.</p>
      </footer>
    </main>
  );
}

function Process({
  number,
  title,
  text,
}: {
  number: string;
  title: string;
  text: string;
}) {
  return (
    <div className="processItem">
      <span>{number}</span>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}