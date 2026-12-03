import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetSubscriptionStateRequestSchema,
  GetSubscriptionStateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616GetSubscriptionStateRouter = t.router({
  postXAmzTargetAWSShield20160616GetSubscriptionState: t.procedure
    .input(GetSubscriptionStateRequestSchema)
    .output(GetSubscriptionStateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
