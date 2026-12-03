import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CostEstimateRequestSchema, CostEstimateResponseSchema } from '../components'

const t = initTRPC.create()

export const getCostEstimateRouter = t.router({
  postGetCostEstimate: t.procedure
    .input(Schema.toStandardSchemaV1(CostEstimateRequestSchema))
    .output(Schema.toStandardSchemaV1(CostEstimateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
