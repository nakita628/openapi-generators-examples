import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeApplicationRequestSchema, DescribeApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523DescribeApplicationRouter = t.router({
  postXAmzTargetKinesisAnalytics20180523DescribeApplication: t.procedure
    .input(DescribeApplicationRequestSchema)
    .output(DescribeApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
