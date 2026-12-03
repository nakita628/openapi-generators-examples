import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeApplicationVersionRequestSchema,
  DescribeApplicationVersionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523DescribeApplicationVersionRouter = t.router({
  postXAmzTargetKinesisAnalytics20180523DescribeApplicationVersion: t.procedure
    .input(DescribeApplicationVersionRequestSchema)
    .output(DescribeApplicationVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
