import Link from "next/link";

const DashboardPage = () => {
  return (
    <div className="min-h-screen bg-[#f4fff7] p-6">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">

        <div>
          <h1 className="text-4xl font-bold text-green-900">
            Dashboard
          </h1>

          <p className="text-green-700 mt-2">
            Welcome back, Admin
          </p>
        </div>

        <Link href={`/admin/barang`}>
          <button className="mt-4 md:mt-0 bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-2xl shadow-lg transition">
            + Add Product
          </button>
        </Link>

      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

        <div className="bg-white p-6 rounded-3xl shadow-md relative overflow-hidden">
          <div className="absolute top-0 right-0 w-20 h-20 bg-green-100 rounded-full -mr-8 -mt-8"></div>

          <p className="text-gray-500 mb-2">
            Total Products
          </p>

          <h2 className="text-4xl font-bold text-green-700">
            120
          </h2>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-md relative overflow-hidden">
          <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-100 rounded-full -mr-8 -mt-8"></div>

          <p className="text-gray-500 mb-2">
            Orders
          </p>

          <h2 className="text-4xl font-bold text-emerald-700">
            85
          </h2>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-md relative overflow-hidden">
          <div className="absolute top-0 right-0 w-20 h-20 bg-lime-100 rounded-full -mr-8 -mt-8"></div>

          <p className="text-gray-500 mb-2">
            Customers
          </p>

          <h2 className="text-4xl font-bold text-lime-700">
            230
          </h2>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-md relative overflow-hidden">
          <div className="absolute top-0 right-0 w-20 h-20 bg-teal-100 rounded-full -mr-8 -mt-8"></div>

          <p className="text-gray-500 mb-2">
            Revenue
          </p>

          <h2 className="text-4xl font-bold text-teal-700">
            Rp 12M
          </h2>
        </div>

      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* Recent Orders */}
        <div className="xl:col-span-2 bg-white rounded-3xl shadow-md p-6">

          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-green-900">
              Recent Orders
            </h2>

            <button className="text-green-700 hover:underline">
              View All
            </button>
          </div>

          <div className="space-y-4">

            <div className="flex items-center justify-between bg-green-50 p-4 rounded-2xl">
              <div>
                <h3 className="font-semibold text-black">
                  Andi
                </h3>

                <p className="text-gray-500 text-sm">
                  Gaming Mouse
                </p>
              </div>

              <div className="text-right">
                <span className="bg-green-200 text-green-800 px-3 py-1 rounded-full text-sm">
                  Completed
                </span>

                <p className="mt-2 font-bold text-green-700">
                  Rp 250.000
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between bg-yellow-50 p-4 rounded-2xl">
              <div>
                <h3 className="font-semibold text-black">
                  Budi
                </h3>

                <p className="text-gray-500 text-sm">
                  Mechanical Keyboard
                </p>
              </div>

              <div className="text-right">
                <span className="bg-yellow-200 text-yellow-800 px-3 py-1 rounded-full text-sm">
                  Pending
                </span>

                <p className="mt-2 font-bold text-yellow-700">
                  Rp 700.000
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between bg-blue-50 p-4 rounded-2xl">
              <div>
                <h3 className="font-semibold text-black">
                  Citra
                </h3>

                <p className="text-gray-500 text-sm">
                  Monitor 24 Inch
                </p>
              </div>

              <div className="text-right">
                <span className="bg-blue-200 text-blue-800 px-3 py-1 rounded-full text-sm">
                  Shipping
                </span>

                <p className="mt-2 font-bold text-blue-700">
                  Rp 2.500.000
                </p>
              </div>
            </div>

          </div>

        </div>

        {/* Right Side */}
        <div className="space-y-6">

          {/* Top Products */}
          <div className="bg-white rounded-3xl shadow-md p-6">

            <h2 className="text-2xl font-bold text-green-900 mb-6">
              Top Products
            </h2>

            <div className="space-y-5">

              <div className="flex items-center justify-between border-b pb-3">
                <div>
                  <h3 className="font-semibold text-black">
                    Gaming Mouse
                  </h3>

                  <p className="text-sm text-gray-500">
                    120 Sales
                  </p>
                </div>

                <span className="text-green-700 font-bold">
                  Rp 250K
                </span>
              </div>

              <div className="flex items-center justify-between border-b pb-3">
                <div>
                  <h3 className="font-semibold text-black">
                    Mechanical Keyboard
                  </h3>

                  <p className="text-sm text-gray-500">
                    98 Sales
                  </p>
                </div>

                <span className="text-green-700 font-bold">
                  Rp 700K
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-black">
                    Headset Gaming
                  </h3>

                  <p className="text-sm text-gray-500">
                    76 Sales
                  </p>
                </div>

                <span className="text-green-700 font-bold">
                  Rp 450K
                </span>
              </div>

            </div>

          </div>

          {/* Analytics Card */}
          <div className="bg-gradient-to-br from-green-700 to-emerald-600 text-white rounded-3xl p-6 shadow-lg">

            <h2 className="text-3xl font-bold mb-3">
              Monthly Growth 📈
            </h2>

            <p className="text-green-100 mb-6">
              Penjualan meningkat drastis bulan ini.
            </p>

            <button className="bg-white text-green-700 px-5 py-3 rounded-2xl font-semibold hover:bg-green-100 transition">
              View Analytics
            </button>

          </div>

        </div>

      </div>

    </div>
  );
};

export default DashboardPage;