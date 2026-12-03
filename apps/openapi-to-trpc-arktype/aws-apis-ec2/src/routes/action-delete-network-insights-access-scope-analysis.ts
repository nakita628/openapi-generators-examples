import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteNetworkInsightsAccessScopeAnalysisRouter = t.router({
  getActionDeleteNetworkInsightsAccessScopeAnalysis: t.procedure
    .input(
      type({
        NetworkInsightsAccessScopeAnalysisId: 'string',
        'DryRun?': 'boolean',
        Action: "'DeleteNetworkInsightsAccessScopeAnalysis'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteNetworkInsightsAccessScopeAnalysis: t.procedure
    .input(type({ Action: "'DeleteNetworkInsightsAccessScopeAnalysis'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
