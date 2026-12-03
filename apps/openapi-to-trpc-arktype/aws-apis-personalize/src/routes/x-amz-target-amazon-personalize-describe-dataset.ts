import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeDatasetRequestSchema, DescribeDatasetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDescribeDatasetRouter = t.router({
  postXAmzTargetAmazonPersonalizeDescribeDataset: t.procedure
    .input(DescribeDatasetRequestSchema)
    .output(DescribeDatasetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
