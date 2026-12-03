import { initTRPC } from '@trpc/server'
import { allocationRouter } from './allocation'
import { assetsRouter } from './assets'
import { cloudCostRouter } from './cloud-cost'
import { inferenceCostRouter } from './inference-cost'

const t = initTRPC.create()

export const appRouter = t.router({
  allocation: allocationRouter,
  assets: assetsRouter,
  cloudCost: cloudCostRouter,
  inferenceCost: inferenceCostRouter,
})
