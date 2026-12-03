import { t, type UnwrapSchema } from 'elysia'
import { BooleanSchema, TimeSeriesIdSchema, UUIDSchema } from '../../components/schemas'

export const PutfeedbackModel = {
  PutFeedbackHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutFeedbackBody: t.Object({
    AnomalyDetectorArn: t.String({
      pattern: 'arn:([a-z\\d-]+):.*:.*:.*:.+',
      maxLength: 256,
      description: 'The Amazon Resource Name (ARN) of the anomaly detector.',
    }),
    AnomalyGroupTimeSeriesFeedback: t.Object(
      {
        AnomalyGroupId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
        TimeSeriesId: t.Optional(t.Intersect([TimeSeriesIdSchema, t.Unknown()])),
        IsAnomaly: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
      },
      { description: 'Feedback for an anomalous metric.' },
    ),
  }),
} as const

export type PutfeedbackModel = {
  [k in keyof typeof PutfeedbackModel]: UnwrapSchema<(typeof PutfeedbackModel)[k]>
}
