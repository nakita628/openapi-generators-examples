import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeDatasetExportJobRequestSchema,
  DescribeDatasetExportJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDescribeDatasetExportJobRouter = t.router({
  postXAmzTargetAmazonPersonalizeDescribeDatasetExportJob: t.procedure
    .input(DescribeDatasetExportJobRequestSchema)
    .output(DescribeDatasetExportJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
