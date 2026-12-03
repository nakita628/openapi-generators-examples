import { initTRPC } from '@trpc/server'
import { get3dsAvailabilityRouter } from './get3ds-availability'
import { getCostEstimateRouter } from './get-cost-estimate'

const t = initTRPC.create()

export const appRouter = t.router({
  get3dsAvailability: get3dsAvailabilityRouter,
  getCostEstimate: getCostEstimateRouter,
})
