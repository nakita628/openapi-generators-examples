import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ComplianceStringFilterListSchema,
  ListComplianceSummariesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMListComplianceSummariesRouter = t.router({
  postXAmzTargetAmazonSSMListComplianceSummaries: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filters?': type(ComplianceStringFilterListSchema).and(
          type('unknown').describe(
            'One or more compliance or inventory filters. Use a filter to return a more specific list of results.',
          ),
        ),
      }),
    )
    .output(ListComplianceSummariesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
