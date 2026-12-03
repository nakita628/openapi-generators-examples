import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListAnomalyGroupRelatedMetricsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListAnomalyGroupRelatedMetricsRouter = t.router({
  postListAnomalyGroupRelatedMetrics: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        AnomalyDetectorArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The Amazon Resource Name (ARN) of the anomaly detector.'),
        AnomalyGroupId: type('string')
          .and(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/)
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('The ID of the anomaly group.'),
        'RelationshipTypeFilter?': type(
          "'CAUSE_OF_INPUT_ANOMALY_GROUP' | 'EFFECT_OF_INPUT_ANOMALY_GROUP'",
        ).describe(
          'Filter for potential causes (<code>CAUSE_OF_INPUT_ANOMALY_GROUP</code>) or downstream effects (<code>EFFECT_OF_INPUT_ANOMALY_GROUP</code>) of the anomaly group.',
        ),
      }),
    )
    .output(ListAnomalyGroupRelatedMetricsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
