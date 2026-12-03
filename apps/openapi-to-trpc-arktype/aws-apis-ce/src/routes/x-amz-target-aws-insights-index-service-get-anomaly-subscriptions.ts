import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetAnomalySubscriptionsRequestSchema,
  GetAnomalySubscriptionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceGetAnomalySubscriptionsRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceGetAnomalySubscriptions: t.procedure
    .input(GetAnomalySubscriptionsRequestSchema)
    .output(GetAnomalySubscriptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
