import { initTRPC, TRPCError } from '@trpc/server'
import { CostEstimateRequestSchema, CostEstimateResponseSchema } from '../components'

const t = initTRPC.create()

export const getCostEstimateRouter = t.router({
  postGetCostEstimate: t.procedure
    .input(CostEstimateRequestSchema)
    .output(CostEstimateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
