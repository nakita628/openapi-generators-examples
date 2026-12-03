import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDisableAwsNetworkPerformanceMetricSubscriptionRouter = t.router({
  getActionDisableAwsNetworkPerformanceMetricSubscription: t.procedure
    .input(
      type({
        'Source?': 'string',
        'Destination?': 'string',
        'Metric?': "'aggregate-latency'",
        'Statistic?': "'p50'",
        'DryRun?': 'boolean',
        Action: "'DisableAwsNetworkPerformanceMetricSubscription'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableAwsNetworkPerformanceMetricSubscription: t.procedure
    .input(
      type({ Action: "'DisableAwsNetworkPerformanceMetricSubscription'", Version: "'2016-11-15'" }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
