import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetFeedbackResponseSchema, TimeSeriesIdSchema, UUIDSchema } from '../components'

const t = initTRPC.create()

export const GetFeedbackRouter = t.router({
  postGetFeedback: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        AnomalyDetectorArn: type('string')
          .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The Amazon Resource Name (ARN) of the anomaly detector.'),
        AnomalyGroupTimeSeriesFeedback: type({
          'AnomalyGroupId?': type(UUIDSchema).and(
            type('unknown').describe('The ID of the anomaly group.'),
          ),
          'TimeSeriesId?': type(TimeSeriesIdSchema).and(
            type('unknown').describe('The ID of the metric.'),
          ),
        }).describe('An anomalous metric in an anomaly group.'),
      }),
    )
    .output(GetFeedbackResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
