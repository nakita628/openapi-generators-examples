import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionEnableAwsNetworkPerformanceMetricSubscriptionRouter = t.router({
  getActionEnableAwsNetworkPerformanceMetricSubscription: t.procedure
    .input(
      type({
        'Source?': 'string',
        'Destination?': 'string',
        'Metric?': "'aggregate-latency'",
        'Statistic?': "'p50'",
        'DryRun?': 'boolean',
        Action: "'EnableAwsNetworkPerformanceMetricSubscription'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableAwsNetworkPerformanceMetricSubscription: t.procedure
    .input(
      type({ Action: "'EnableAwsNetworkPerformanceMetricSubscription'", Version: "'2016-11-15'" }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
