import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeStreamOutputSchema, StreamARNSchema, StreamNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202DescribeStreamRouter = t.router({
  postXAmzTargetKinesis20131202DescribeStream: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'ExclusiveStartShardId?': 'string',
        'StreamName?': type(StreamNameSchema).and(
          type('unknown').describe('The name of the stream to describe.'),
        ),
        'StreamARN?': type(StreamARNSchema).and(type('unknown').describe('The ARN of the stream.')),
      }),
    )
    .output(DescribeStreamOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
