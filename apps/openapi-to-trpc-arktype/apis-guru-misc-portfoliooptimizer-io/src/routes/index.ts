import { initTRPC } from '@trpc/server'
import { assetsRouter } from './assets'
import { factorsRouter } from './factors'
import { portfolioRouter } from './portfolio'

const t = initTRPC.create()

export const appRouter = t.router({
  assets: assetsRouter,
  factors: factorsRouter,
  portfolio: portfolioRouter,
})
