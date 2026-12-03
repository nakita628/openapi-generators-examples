import { Elysia } from 'elysia'
import { root } from './modules/root'
import { account } from './modules/account'
import { block } from './modules/block'
import { blockchain } from './modules/blockchain'
import { contract } from './modules/contract'
import { echo } from './modules/echo'
import { erc20 } from './modules/erc20'
import { key } from './modules/key'
import { transaction } from './modules/transaction'
import { version } from './modules/version'
import { wallet } from './modules/wallet'

export const app = new Elysia()
  .use(root)
  .use(account)
  .use(block)
  .use(blockchain)
  .use(contract)
  .use(echo)
  .use(erc20)
  .use(key)
  .use(transaction)
  .use(version)
  .use(wallet)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
