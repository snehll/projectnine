import Image from "next/image";
import Link from "next/link";
const Divider = () => <div className="h-16" />;

const options = [
  { label: "Air Transportation", year: "/airtransport.png" },
  { label: "Heavy Transportation", year: "/heavytransport.png" },
  { label: "Road Transport", year: "/roadtransport.png" },
  { label: "Intermodal Transportation", year: "/intermmodaltransport.png" },
  { label: "Door-to-Door Air Cargo", year: "/doortodooraircargo.png" },
  { label: "Project Transportation", year: "/projecttransportation.png" },
  { label: "Full Transportation", year: "/fulltransport.png" },
];

export default function Home() {
  return (
    <main className="bg-[#000230] flex-1 flex flex-col w-screen text-black md:px-10 md:py-10 px-5 py-8">
      <section className="h-[90vh] bg-white w-full overflow-hidden relative rounded-[40px] md:px-14 md:pt-5 md:pb-16 pb-8 px-3 pt-6">
        <Image
          src="/logo.png"
          alt="Decorative Top Left"
          fill
          className="object-cover z-0"
        />
        <div className="absolute top-0 left-0 right-0 bottom-0 bg-black opacity-60" />
        <div className="border-2 w-full h-full flex flex-col justify-between z-10">
          <div className="md:py-4 md:px-6 py-2 px-3 rounded-full flex bg-[#498cf0ab] z-10 justify-between items-center">
            <div className="">
              <p className=" font-bold text-white text-xl z-10">Replace</p>
            </div>
            <div className="md:flex hidden justify-between items-center gap-4">
              {["Home", "About", "Services", "Contact"].map((item) => (
                <p
                  key={item}
                  className="text-white hover:text-black font-normal text-lg hover:underline cursor-pointer">
                  {item}
                </p>
              ))}
            </div>
          </div>
          <div className="z-10">
            <div className="text-white font-bold md:text-[80px] text-4xl md:leading-[86px]">
              Seamless
              <br /> <span className="text-[#498df0]">Friegth</span>, on time
              <br /> eveytime
            </div>
            <div className="">
              <button className="mt-6 w-full md:w-1/4 bg-[#498df0] text-white px-16 py-5 rounded-full font-semibold hover:bg-gray-800">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </section>
      <Divider />
      <section className="w-full overflow-hidden gap-10 flex flex-col relative rounded-[40px] md:px-14 md:pt-5 md:pb-16 pb-8 px-1 pt-6">
        <div className="flex justify-between">
          <div className="text-white font-bold md:text-5xl text-2xl md:leading-[60px]">
            <div className="text-sm mb-4 text-[#498df0]">ABOUT US</div>
            Trusted Logistics
            <br /> <span className="text-[#498df0]">Partner</span>, Across the
            <br /> Globe
          </div>
          <div className=" flex-col justify-end hidden md:flex">
            <button className="w-full md:w-2/2 bg-[#498df0] text-white px-10 py-3 rounded-full font-semibold hover:bg-gray-800">
              Get Started
            </button>
          </div>
        </div>
        <div className="relative h-[80vh] md:h-[65vh]  overflow-hidden rounded-[40px]">
          <Image
            src="/aboutus.png"
            alt="Decorative Top Left"
            fill
            className="object-cover z-0"
          />
        </div>
        <div className="">
          <button className="w-full md:hidden bg-[#498df0] text-white px-10 py-3 rounded-full font-semibold hover:bg-gray-800">
            Get Started
          </button>
        </div>
      </section>
      <Divider />
      <section className="w-full overflow-hidden gap-10 flex flex-col relative rounded-[40px] md:px-14 md:pt-5 md:pb-16 pb-8 px-1 pt-6">
        <div className="flex justify-between">
          <div className="text-white font-bold md:text-5xl text-2xl md:leading-[60px]">
            <div className="text-sm mb-4 text-[#498df0] uppercase">
              Our Services
            </div>
            Services we
            <br /> <span className="text-[#498df0]">render</span>
          </div>
          <div className=" flex-col justify-end hidden md:flex">
            <button className="w-full md:w-2/2 bg-[#498df0] text-white px-10 py-3 rounded-full font-normal hover:bg-gray-800">
              Request a Service
            </button>
          </div>
        </div>
        <div className=" w-full flex md:flex-row flex-col flex-wrap gap-5 justify-center items-center">
          {options.map((item) => (
            <div key={item.label} className=" bg-black md:w-[476px] w-full">
              <ServiceCard
                image={item.year}
                text={item.label}
                key={item.label}
              />
            </div>
          ))}
        </div>

        <div className="">
          <button className="w-full md:hidden bg-[#498df0] text-white px-10 py-3 rounded-full font-normal hover:bg-gray-800">
            Request a Service
          </button>
        </div>
      </section>
      <Divider />
      <section className="w-full overflow-hidden gap-10 flex flex-col relative rounded-[40px] md:px-14 md:pt-5 md:pb-16 pb-8 px-1 pt-6">
        <div className="flex justify-between">
          <div className="text-white font-bold md:text-5xl text-2xl md:leading-[60px]">
            <div className="text-sm mb-4 text-[#498df0] uppercase">
              Why Us ?
            </div>
            Why
            <span className="text-[#498df0]"> Micromegas</span> is the <br />
            place for <span className="text-[#498df0]">You</span>
          </div>
          <div className=" flex-col justify-end hidden md:flex">
            <button className="w-full md:w-2/2 bg-[#498df0] text-white px-10 py-3 rounded-full font-normal hover:bg-gray-800">
              Explore a Service
            </button>
          </div>
        </div>
        <div className=" w-full md:px-20 px-2 flex md:flex-row flex-col flex-wrap gap-5 justify-center items-center">
          <div className="w-full flex md:flex-row flex-col gap-6 justify-between">
            <div className="flex-1 gap-6 flex flex-col">
              <div className="p-5 md:p-10 flex-1 backdrop-blur-md rounded-[20px] bg-[#498df0]/10 border border-[#498df0]/30 shadow-2xl shadow-[#498df0]/20 overflow-hidden flex flex-col gap-6">
                <div className="md:w-16 md:h-16 w-10 h-10 md:rounded-2xl rounded-xl bg-[#000230]" />
                <div>
                  <p className="font-semibold leading-8 text-white text-2xl">
                    Real Time tracking
                  </p>
                </div>
                <div className="w-[92%]">
                  <span className="text-white/70 text-base font-normal leading-6">
                    Track your shipment with updates at every step of the way.
                    We are always striving to keep you in the know of how your
                    shipment is moving and where it has gotten to. Receiving
                    instant update on the changes in places and prices across
                    the shipment time through our notificaton channels.
                  </span>
                </div>
              </div>
              <div className="gap-6 flex md:flex-row flex-col flex-1">
                <div className="p-5 flex-1 backdrop-blur-md rounded-[20px] bg-[#498df0]/10 border border-[#498df0]/30 shadow-2xl shadow-[#498df0]/20 overflow-hidden flex flex-col gap-6">
                  <div className="md:w-16 md:h-16 w-10 h-10 md:rounded-2xl rounded-xl bg-[#000230]" />
                  <div>
                    <p className="font-semibold leading-8 text-white text-2xl">
                      Global Coverage
                    </p>
                  </div>
                  <div className="w-[92%]">
                    <span className="text-white/70 text-base font-normal leading-5">
                      Our delivery channel spans across differnt country in
                      different countries. With this networks we are able to
                      provide you with a smooth and seamless experience while
                      dealing with us
                    </span>
                  </div>
                </div>
                <div className="p-5 flex-1 backdrop-blur-md rounded-[20px] bg-[#498df0]/10 border border-[#498df0]/30 shadow-2xl shadow-[#498df0]/20 overflow-hidden flex flex-col gap-6">
                  <div className="md:w-16 md:h-16 w-10 h-10 md:rounded-2xl rounded-xl bg-[#000230]" />
                  <div>
                    <p className="font-semibold leading-8 text-white text-2xl">
                      Secure & Reliable
                    </p>
                  </div>
                  <div className="w-[92%]">
                    <span className="text-white/70 text-base font-normal leading-5">
                      We prioritize your product's safety with top-notch ecurity
                      protocols and trusted transport partners for a weary free
                      experience
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="md:w-[400px] md:p-10 p-4 backdrop-blur-md rounded-[20px] bg-[#498df0]/10 border border-[#498df0]/30 shadow-2xl shadow-[#498df0]/20 overflow-hidden flex flex-col gap-6 relative">
              <div className="md:w-16 md:h-16 w-10 h-10 md:rounded-2xl rounded-xl bg-[#000230]" />
              <div>
                <p className="font-semibold leading-8 text-white text-2xl">
                  Fast Delivery
                </p>
              </div>
              <div>
                <span className="text-white/70 text-base font-normal leading-5">
                  Our express logistics solutions ensures your goods arrive
                  quickly, without compromising on safety or quality of service.
                </span>
              </div>
              <div>
                <span className="text-white/70 text-base font-normal leading-5">
                  Weather its domestic or international, we prioritize your time
                  sensitive shipmment with high-speed coordination.
                </span>
              </div>
              <div>
                <span className="text-white/70 text-base font-normal leading-5">
                  With flexible cheduling and 24/7 support we shine and bring
                  you the best.
                </span>
              </div>
              <div className="absolute hidden md:block bottom-10">
                <button className="w-full bg-[#498df0] text-white px-10 py-3 rounded-full font-normal hover:bg-gray-800">
                  Explore a Service
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="">
          <button className="w-full md:hidden bg-[#498df0] text-white px-10 py-3 rounded-full font-normal hover:bg-gray-800">
            Explore a Service
          </button>
        </div>
      </section>
      <Divider />
      <Divider />
      <section className="w-full overflow-hidden gap-20 flex flex-col md:flex-row relative rounded-[40px] md:px-14 md:pt-5 md:pb-16 pb-8 px-1 pt-6">
        <div className="flex w-[25%]">
          <div className="text-white flex-col flex gap-5 font-bold md:text-5xl text-2xl md:leading-[60px]">
            <div className="text-sm mb-4 text-[#498df0] uppercase">LOGO</div>
            <div className="text-sm mb-4">
              <p className="font-medium text-2xl">Email</p>
              <p className="font-normal text-base">
                tolulopebamisile@gmail.com
              </p>
            </div>
            <div className="text-sm mb-4 ">
              <p className="font-medium text-2xl">Location</p>
              <p className="font-normal text-base">
                4281, lekki ogombo, street lagos, nigeria
              </p>
            </div>
          </div>
        </div>
        <div className="w-full flex md:flex-row flex-col gap-6 justify-between">
          <div className="flex-1 gap-10 flex flex-col">
            <div className="text-xl mb-1 text-white font-semibold uppercase">
              Contact Us
            </div>
            <div className="gap-6 flex md:flex-row flex-col">
              <input
                className="p-5 flex-1 backdrop-blur-md rounded-[10px] bg-[#498df0]/10 border border-[#498df0]/30 shadow-2xl shadow-[#498df0]/20 overflow-hidden flex flex-col gap-6 text-white"
                placeholder="Full name"
                type="text"
                name="fades"
                id="fades"
              />
              <input
                className="p-5 flex-1 backdrop-blur-md rounded-[10px] bg-[#498df0]/10 border border-[#498df0]/30 shadow-2xl shadow-[#498df0]/20 overflow-hidden flex flex-col gap-6 text-white"
                placeholder="Services"
                type="text"
                name="fadess"
                id="fadess"
              />
            </div>

            <div className="h-[300px] flex-1 w-full">
              <input
                height={120}
                className="p-5 w-full backdrop-blur-md h-[300px] rounded-[10px] bg-[#498df0]/10 border border-[#498df0]/30 shadow-2xl shadow-[#498df0]/20 overflow-hidden flex gap-6 text-white justify-end flex-col"
                placeholder="Message"
                type="text"
                name="fade"
                id="fade"
              />
            </div>
            <div className="flex items-center gap-3">
              <div className="border border-[#498df0] w-5 h-5 rounded-md"/>
              <div className="text-white text-base">
                I have agreed to the{" "}
                <Link href={"/terms&condition"} className="text-[#498df0]">
                  Terms
                </Link>{" "}
                and{" "}
                <Link href={"/privacy-policy"} className="text-[#498df0]">
                  Condition
                </Link>
              </div>
            </div>
            <div className="flex md:justify-end w-full">
              <div className="">
                <button className="w-full bg-[#498df0] text-white px-24 py-3 rounded-xl font-normal hover:bg-gray-800">
                  Contact us
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Divider />
      <Divider />
      <section className="w-full justify-center items-center flex py-16">
        <div>
          <span className="text-sm text-white font-normal">
            © {new Date().getFullYear()} My Company. All rights reserved.
          </span>
        </div>
      </section>
    </main>
  );
}

const ServiceCard = ({ image, text }: { image: string; text: string }) => (
  <div className="relative h-[30vh] hover:h-[50vh] md:h-[40vh]  overflow-hidden rounded-[20px]">
    <Image
      src={image}
      alt="Decorative Top Left"
      fill
      className="object-cover z-0"
    />
    <div className="absolute bottom-0 left-0 right-0 w-full rounded-[20px] overflow-hidden">
      <div className="backdrop-blur-md rounded-[20px] bg-[#498df0]/10 border border-[#498df0]/30 shadow-2xl shadow-[#498df0]/20 overflow-hidden">
        <div className="h-1 bg-[#498df0] opacity-60" />

        <div className="md:px-6 px-3 md:py-4 py-1 flex gap-3">
          <div className="w-5 h-7 bg-[#498df0]" />
          <p className="text-black text-left text-sm md:text-xl font-semibold">
            {text}
          </p>
        </div>
      </div>
    </div>
  </div>
);
