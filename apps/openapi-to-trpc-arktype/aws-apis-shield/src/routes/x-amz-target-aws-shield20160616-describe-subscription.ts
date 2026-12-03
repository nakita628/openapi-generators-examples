import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeSubscriptionRequestSchema,
  DescribeSubscriptionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616DescribeSubscriptionRouter = t.router({
  postXAmzTargetAWSShield20160616DescribeSubscription: t.procedure
    .input(DescribeSubscriptionRequestSchema)
    .output(DescribeSubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
