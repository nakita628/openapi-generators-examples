import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeStreamSummaryInputSchema, DescribeStreamSummaryOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202DescribeStreamSummaryRouter = t.router({
  postXAmzTargetKinesis20131202DescribeStreamSummary: t.procedure
    .input(DescribeStreamSummaryInputSchema)
    .output(DescribeStreamSummaryOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
