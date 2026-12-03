import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeDatasetGroupRequestSchema,
  DescribeDatasetGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDescribeDatasetGroupRouter = t.router({
  postXAmzTargetAmazonForecastDescribeDatasetGroup: t.procedure
    .input(DescribeDatasetGroupRequestSchema)
    .output(DescribeDatasetGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
