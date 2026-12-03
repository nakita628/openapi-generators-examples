import { Elysia } from 'elysia'
import { root } from './modules/root'
import { health } from './modules/health'
import { blocks } from './modules/blocks'
import { genesis } from './modules/genesis'
import { governance } from './modules/governance'
import { epochs } from './modules/epochs'
import { txs } from './modules/txs'
import { tx } from './modules/tx'
import { accounts } from './modules/accounts'
import { mempool } from './modules/mempool'
import { metadata } from './modules/metadata'
import { addresses } from './modules/addresses'
import { pools } from './modules/pools'
import { assets } from './modules/assets'
import { scripts } from './modules/scripts'
import { utils } from './modules/utils'
import { ipfs } from './modules/ipfs'
import { metrics } from './modules/metrics'
import { network } from './modules/network'

export const app = new Elysia()
  .use(root)
  .use(health)
  .use(blocks)
  .use(genesis)
  .use(governance)
  .use(epochs)
  .use(txs)
  .use(tx)
  .use(accounts)
  .use(mempool)
  .use(metadata)
  .use(addresses)
  .use(pools)
  .use(assets)
  .use(scripts)
  .use(utils)
  .use(ipfs)
  .use(metrics)
  .use(network)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
