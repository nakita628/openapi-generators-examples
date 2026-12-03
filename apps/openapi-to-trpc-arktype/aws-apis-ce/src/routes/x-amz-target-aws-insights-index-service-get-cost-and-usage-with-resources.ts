import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetCostAndUsageWithResourcesRequestSchema,
  GetCostAndUsageWithResourcesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceGetCostAndUsageWithResourcesRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceGetCostAndUsageWithResources: t.procedure
    .input(GetCostAndUsageWithResourcesRequestSchema)
    .output(GetCostAndUsageWithResourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
