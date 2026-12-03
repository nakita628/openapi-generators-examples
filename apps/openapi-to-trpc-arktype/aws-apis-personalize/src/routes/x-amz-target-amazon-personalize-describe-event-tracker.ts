import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeEventTrackerRequestSchema,
  DescribeEventTrackerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDescribeEventTrackerRouter = t.router({
  postXAmzTargetAmazonPersonalizeDescribeEventTracker: t.procedure
    .input(DescribeEventTrackerRequestSchema)
    .output(DescribeEventTrackerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
