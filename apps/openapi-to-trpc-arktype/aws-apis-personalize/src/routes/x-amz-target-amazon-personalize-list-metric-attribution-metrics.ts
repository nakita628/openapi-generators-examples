import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ArnSchema, ListMetricAttributionMetricsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeListMetricAttributionMetricsRouter = t.router({
  postXAmzTargetAmazonPersonalizeListMetricAttributionMetrics: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'metricAttributionArn?': type(ArnSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) of the metric attribution to retrieve attributes for.',
          ),
        ),
      }),
    )
    .output(ListMetricAttributionMetricsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
