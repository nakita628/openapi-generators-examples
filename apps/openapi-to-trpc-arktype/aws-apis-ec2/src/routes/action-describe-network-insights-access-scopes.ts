import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, NetworkInsightsAccessScopeIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeNetworkInsightsAccessScopesRouter = t.router({
  getActionDescribeNetworkInsightsAccessScopes: t.procedure
    .input(
      type({
        'NetworkInsightsAccessScopeId?': type(
          type(NetworkInsightsAccessScopeIdSchema).and('unknown'),
        ).array(),
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer >= 1 & number.integer <= 100',
        'DryRun?': 'boolean',
        'NextToken?': 'string',
        Action: "'DescribeNetworkInsightsAccessScopes'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeNetworkInsightsAccessScopes: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeNetworkInsightsAccessScopes'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
