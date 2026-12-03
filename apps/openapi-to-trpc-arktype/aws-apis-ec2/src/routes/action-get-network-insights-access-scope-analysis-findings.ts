import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetNetworkInsightsAccessScopeAnalysisFindingsRouter = t.router({
  getActionGetNetworkInsightsAccessScopeAnalysisFindings: t.procedure
    .input(
      type({
        NetworkInsightsAccessScopeAnalysisId: 'string',
        'MaxResults?': 'number.integer >= 1 & number.integer <= 100',
        'NextToken?': 'string',
        'DryRun?': 'boolean',
        Action: "'GetNetworkInsightsAccessScopeAnalysisFindings'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetNetworkInsightsAccessScopeAnalysisFindings: t.procedure
    .input(
      type({ Action: "'GetNetworkInsightsAccessScopeAnalysisFindings'", Version: "'2016-11-15'" }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
