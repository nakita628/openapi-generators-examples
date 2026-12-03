import { initTRPC, TRPCError } from '@trpc/server'
import { CreateSubscriptionRequestSchema, CreateSubscriptionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616CreateSubscriptionRouter = t.router({
  postXAmzTargetAWSShield20160616CreateSubscription: t.procedure
    .input(CreateSubscriptionRequestSchema)
    .output(CreateSubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
