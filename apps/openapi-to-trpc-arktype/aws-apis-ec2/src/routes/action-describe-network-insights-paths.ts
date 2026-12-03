import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, NetworkInsightsPathIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeNetworkInsightsPathsRouter = t.router({
  getActionDescribeNetworkInsightsPaths: t.procedure
    .input(
      type({
        'NetworkInsightsPathId?': type(type(NetworkInsightsPathIdSchema).and('unknown')).array(),
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer >= 1 & number.integer <= 100',
        'DryRun?': 'boolean',
        'NextToken?': 'string',
        Action: "'DescribeNetworkInsightsPaths'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeNetworkInsightsPaths: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeNetworkInsightsPaths'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
