import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetNetworkInsightsAccessScopeContentRouter = t.router({
  getActionGetNetworkInsightsAccessScopeContent: t.procedure
    .input(
      type({
        NetworkInsightsAccessScopeId: 'string',
        'DryRun?': 'boolean',
        Action: "'GetNetworkInsightsAccessScopeContent'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetNetworkInsightsAccessScopeContent: t.procedure
    .input(type({ Action: "'GetNetworkInsightsAccessScopeContent'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
