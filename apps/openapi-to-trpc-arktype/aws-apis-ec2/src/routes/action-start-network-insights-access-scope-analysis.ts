import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionStartNetworkInsightsAccessScopeAnalysisRouter = t.router({
  getActionStartNetworkInsightsAccessScopeAnalysis: t.procedure
    .input(
      type({
        NetworkInsightsAccessScopeId: 'string',
        'DryRun?': 'boolean',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        ClientToken: 'string',
        Action: "'StartNetworkInsightsAccessScopeAnalysis'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStartNetworkInsightsAccessScopeAnalysis: t.procedure
    .input(type({ Action: "'StartNetworkInsightsAccessScopeAnalysis'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
