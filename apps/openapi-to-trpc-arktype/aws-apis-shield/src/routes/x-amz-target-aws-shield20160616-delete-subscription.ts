import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteSubscriptionRequestSchema, DeleteSubscriptionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616DeleteSubscriptionRouter = t.router({
  postXAmzTargetAWSShield20160616DeleteSubscription: t.procedure
    .input(DeleteSubscriptionRequestSchema)
    .output(DeleteSubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
