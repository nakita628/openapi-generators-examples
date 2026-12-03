import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BooleanSchema,
  PutFeedbackResponseSchema,
  TimeSeriesIdSchema,
  UUIDSchema,
} from '../components'

const t = initTRPC.create()

export const PutFeedbackRouter = t.router({
  postPutFeedback: t.procedure
    .input(
      type({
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
          'IsAnomaly?': type(BooleanSchema).and(
            type('unknown').describe('Feedback on whether the metric is a legitimate anomaly.'),
          ),
        }).describe('Feedback for an anomalous metric.'),
      }),
    )
    .output(PutFeedbackResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
