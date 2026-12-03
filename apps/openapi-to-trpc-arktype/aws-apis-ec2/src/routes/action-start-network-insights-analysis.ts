import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ResourceArnSchema, StringSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionStartNetworkInsightsAnalysisRouter = t.router({
  getActionStartNetworkInsightsAnalysis: t.procedure
    .input(
      type({
        NetworkInsightsPathId: 'string',
        'AdditionalAccount?': type(type(StringSchema).and('unknown')).array(),
        'FilterInArn?': type(type(ResourceArnSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        ClientToken: 'string',
        Action: "'StartNetworkInsightsAnalysis'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStartNetworkInsightsAnalysis: t.procedure
    .input(type({ Action: "'StartNetworkInsightsAnalysis'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
