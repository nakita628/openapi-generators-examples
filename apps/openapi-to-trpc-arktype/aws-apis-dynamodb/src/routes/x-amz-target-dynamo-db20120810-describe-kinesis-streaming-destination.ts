import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeKinesisStreamingDestinationInputSchema,
  DescribeKinesisStreamingDestinationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810DescribeKinesisStreamingDestinationRouter = t.router({
  postXAmzTargetDynamoDB20120810DescribeKinesisStreamingDestination: t.procedure
    .input(DescribeKinesisStreamingDestinationInputSchema)
    .output(DescribeKinesisStreamingDestinationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
