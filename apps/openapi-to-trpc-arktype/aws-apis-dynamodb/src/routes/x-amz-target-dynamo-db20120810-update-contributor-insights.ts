import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateContributorInsightsInputSchema,
  UpdateContributorInsightsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810UpdateContributorInsightsRouter = t.router({
  postXAmzTargetDynamoDB20120810UpdateContributorInsights: t.procedure
    .input(UpdateContributorInsightsInputSchema)
    .output(UpdateContributorInsightsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
