import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeAwsNetworkPerformanceMetricSubscriptionsRouter = t.router({
  getActionDescribeAwsNetworkPerformanceMetricSubscriptions: t.procedure
    .input(
      type({
        'MaxResults?': 'number.integer >= 0 & number.integer <= 100',
        'NextToken?': 'string',
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'DescribeAwsNetworkPerformanceMetricSubscriptions'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAwsNetworkPerformanceMetricSubscriptions: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeAwsNetworkPerformanceMetricSubscriptions'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
