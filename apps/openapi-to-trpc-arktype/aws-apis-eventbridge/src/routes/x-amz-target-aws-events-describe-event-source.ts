import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeEventSourceRequestSchema, DescribeEventSourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsDescribeEventSourceRouter = t.router({
  postXAmzTargetAWSEventsDescribeEventSource: t.procedure
    .input(DescribeEventSourceRequestSchema)
    .output(DescribeEventSourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
