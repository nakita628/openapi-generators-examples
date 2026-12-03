import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ConformancePackNamesToSummarizeListSchema,
  GetConformancePackComplianceSummaryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceGetConformancePackComplianceSummaryRouter = t.router({
  postXAmzTargetStarlingDoveServiceGetConformancePackComplianceSummary: t.procedure
    .input(
      type({
        'Limit?': 'string',
        'NextToken?': 'string',
        ConformancePackNames: type(ConformancePackNamesToSummarizeListSchema).and(
          type('unknown').describe('Names of conformance packs.'),
        ),
      }),
    )
    .output(GetConformancePackComplianceSummaryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
