import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeDatasetRequestSchema, DescribeDatasetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceDescribeDatasetRouter = t.router({
  postXAmzTargetRekognitionServiceDescribeDataset: t.procedure
    .input(DescribeDatasetRequestSchema)
    .output(DescribeDatasetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
