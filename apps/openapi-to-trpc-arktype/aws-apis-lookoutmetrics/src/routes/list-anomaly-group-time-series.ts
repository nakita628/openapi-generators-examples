import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListAnomalyGroupTimeSeriesResponseSchema } from '../components'

const t = initTRPC.create()

export const ListAnomalyGroupTimeSeriesRouter = t.router({
  postListAnomalyGroupTimeSeries: t.procedure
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
        MetricName: type('string')
          .and(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The name of the measure field.'),
      }),
    )
    .output(ListAnomalyGroupTimeSeriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
