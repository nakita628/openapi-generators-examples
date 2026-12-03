import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AccessScopePathRequestSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateNetworkInsightsAccessScopeRouter = t.router({
  getActionCreateNetworkInsightsAccessScope: t.procedure
    .input(
      type({
        'MatchPath?': type(type(AccessScopePathRequestSchema).and('unknown')).array(),
        'ExcludePath?': type(type(AccessScopePathRequestSchema).and('unknown')).array(),
        ClientToken: 'string',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'CreateNetworkInsightsAccessScope'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateNetworkInsightsAccessScope: t.procedure
    .input(type({ Action: "'CreateNetworkInsightsAccessScope'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
