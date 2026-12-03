import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeReplayRequestSchema, DescribeReplayResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsDescribeReplayRouter = t.router({
  postXAmzTargetAWSEventsDescribeReplay: t.procedure
    .input(DescribeReplayRequestSchema)
    .output(DescribeReplayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
