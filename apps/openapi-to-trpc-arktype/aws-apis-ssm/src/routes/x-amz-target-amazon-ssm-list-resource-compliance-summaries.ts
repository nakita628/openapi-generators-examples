import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ComplianceStringFilterListSchema,
  ListResourceComplianceSummariesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMListResourceComplianceSummariesRouter = t.router({
  postXAmzTargetAmazonSSMListResourceComplianceSummaries: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filters?': type(ComplianceStringFilterListSchema).and(
          type('unknown').describe(
            'One or more filters. Use a filter to return a more specific list of results.',
          ),
        ),
      }),
    )
    .output(ListResourceComplianceSummariesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
