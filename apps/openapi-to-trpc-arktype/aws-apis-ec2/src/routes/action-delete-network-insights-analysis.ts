import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteNetworkInsightsAnalysisRouter = t.router({
  getActionDeleteNetworkInsightsAnalysis: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        NetworkInsightsAnalysisId: 'string',
        Action: "'DeleteNetworkInsightsAnalysis'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteNetworkInsightsAnalysis: t.procedure
    .input(type({ Action: "'DeleteNetworkInsightsAnalysis'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
