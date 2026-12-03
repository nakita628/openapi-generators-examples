import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeStackSummaryRequestSchema, DescribeStackSummaryResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeStackSummaryRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeStackSummary: t.procedure
    .input(DescribeStackSummaryRequestSchema)
    .output(DescribeStackSummaryResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
