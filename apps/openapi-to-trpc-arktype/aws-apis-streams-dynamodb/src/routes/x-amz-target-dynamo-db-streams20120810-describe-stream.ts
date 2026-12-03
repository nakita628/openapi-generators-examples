import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeStreamInputSchema, DescribeStreamOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDBStreams20120810DescribeStreamRouter = t.router({
  postXAmzTargetDynamoDBStreams20120810DescribeStream: t.procedure
    .input(DescribeStreamInputSchema)
    .output(DescribeStreamOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
