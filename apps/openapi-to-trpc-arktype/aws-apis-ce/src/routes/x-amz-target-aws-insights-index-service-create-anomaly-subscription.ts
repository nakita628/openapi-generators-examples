import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateAnomalySubscriptionRequestSchema,
  CreateAnomalySubscriptionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceCreateAnomalySubscriptionRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceCreateAnomalySubscription: t.procedure
    .input(CreateAnomalySubscriptionRequestSchema)
    .output(CreateAnomalySubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
