import { t, type UnwrapSchema } from 'elysia'
import { TimeSeriesIdSchema, UUIDSchema } from '../../components/schemas'

export const GetfeedbackModel = {
  GetFeedbackQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  GetFeedbackHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetFeedbackBody: t.Object({
    AnomalyDetectorArn: t.String({
      pattern: 'arn:([a-z\\d-]+):.*:.*:.*:.+',
      maxLength: 256,
      description: 'The Amazon Resource Name (ARN) of the anomaly detector.',
    }),
    AnomalyGroupTimeSeriesFeedback: t.Object(
      {
        AnomalyGroupId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
        TimeSeriesId: t.Optional(t.Intersect([TimeSeriesIdSchema, t.Unknown()])),
      },
      { description: 'An anomalous metric in an anomaly group.' },
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'The maximum number of results to return.',
      }),
    ),
    NextToken: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        minLength: 1,
        maxLength: 3000,
        description:
          "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
      }),
    ),
  }),
} as const

export type GetfeedbackModel = {
  [k in keyof typeof GetfeedbackModel]: UnwrapSchema<(typeof GetfeedbackModel)[k]>
}
