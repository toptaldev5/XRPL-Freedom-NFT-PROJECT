import { useState } from 'react';
import Head from 'next/head';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';

export default function Home() {
  const [isConnected, setIsConnected] = useState(false);

  const connectWallet = async () => {
    // TODO: Implement XRPL wallet connection
    setIsConnected(true);
  };

  return (
    <>
      <Head>
        <title>XRPL Freedom NFT Marketplace</title>
        <meta name="description" content="A decentralized NFT marketplace on the XRPL" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <header className="flex justify-between items-center mb-12">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"></div>
              <h1 className="text-2xl font-bold text-white">XRPL Freedom</h1>
            </div>
            <Button
              onClick={connectWallet}
              variant={isConnected ? "secondary" : "default"}
            >
              {isConnected ? "Connected" : "Connect Wallet"}
            </Button>
          </header>

          {/* Hero Section */}
          <section className="text-center mb-16">
            <h2 className="text-5xl font-bold text-white mb-6">
              Freedom NFT Marketplace
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Create, trade, and collect unique NFTs on the XRPL.
              Built by Freedom Phoenix and the XRPL community.
            </p>
            <div className="space-x-4">
              <Button size="lg" className="bg-gradient-to-r from-purple-600 to-blue-600">
                Explore NFTs
              </Button>
              <Button size="lg" variant="outline">
                Create NFT
              </Button>
            </div>
          </section>

          {/* Features */}
          <section className="grid md:grid-cols-3 gap-8 mb-16">
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Lightning Fast</CardTitle>
                <CardDescription className="text-gray-300">
                  Experience 3-5 second transactions on the XRPL
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400">
                  No more waiting for confirmations. Your NFT trades happen instantly.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Low Fees</CardTitle>
                <CardDescription className="text-gray-300">
                  Transactions cost fractions of a cent
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400">
                  Mint and trade NFTs without breaking the bank on gas fees.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Community Driven</CardTitle>
                <CardDescription className="text-gray-300">
                  Built for the XRPL community, by the community
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400">
                  Join Freedom Phoenix and fellow creators in this decentralized marketplace.
                </p>
              </CardContent>
            </Card>
          </section>

          {/* Stats */}
          <section className="text-center">
            <div className="grid md:grid-cols-4 gap-8">
              <div>
                <div className="text-3xl font-bold text-white mb-2">0</div>
                <div className="text-gray-400">NFTs Created</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white mb-2">0</div>
                <div className="text-gray-400">Active Traders</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white mb-2">0 XRP</div>
                <div className="text-gray-400">Total Volume</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white mb-2">0</div>
                <div className="text-gray-400">Collections</div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
