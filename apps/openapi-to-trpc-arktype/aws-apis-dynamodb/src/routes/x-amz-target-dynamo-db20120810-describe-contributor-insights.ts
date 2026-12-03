import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeContributorInsightsInputSchema,
  DescribeContributorInsightsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810DescribeContributorInsightsRouter = t.router({
  postXAmzTargetDynamoDB20120810DescribeContributorInsights: t.procedure
    .input(DescribeContributorInsightsInputSchema)
    .output(DescribeContributorInsightsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
