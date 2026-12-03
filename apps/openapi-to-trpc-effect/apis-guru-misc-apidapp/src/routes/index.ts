import { initTRPC } from '@trpc/server'
import { rootRouter } from './root'
import { accountRouter } from './account'
import { blockRouter } from './block'
import { blockchainRouter } from './blockchain'
import { contractRouter } from './contract'
import { echoRouter } from './echo'
import { erc20Router } from './erc20'
import { keyRouter } from './key'
import { transactionRouter } from './transaction'
import { versionRouter } from './version'
import { walletRouter } from './wallet'

const t = initTRPC.create()

export const appRouter = t.router({
  root: rootRouter,
  account: accountRouter,
  block: blockRouter,
  blockchain: blockchainRouter,
  contract: contractRouter,
  echo: echoRouter,
  erc20: erc20Router,
  key: keyRouter,
  transaction: transactionRouter,
  version: versionRouter,
  wallet: walletRouter,
})
