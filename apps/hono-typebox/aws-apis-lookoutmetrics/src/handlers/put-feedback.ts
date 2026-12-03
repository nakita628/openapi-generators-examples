import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { UUIDSchema, TimeSeriesIdSchema, BooleanSchema } from '../components'

export const putFeedbackHandler = new Hono().post(
  '/PutFeedback',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      AnomalyDetectorArn: Type.String({
        pattern: 'arn:([a-z\\d-]+):.*:.*:.*:.+',
        maxLength: 256,
        description: 'The Amazon Resource Name (ARN) of the anomaly detector.',
      }),
      AnomalyGroupTimeSeriesFeedback: Type.Object(
        {
          AnomalyGroupId: Type.Optional(
            Type.Intersect([UUIDSchema, Type.Any({ description: 'The ID of the anomaly group.' })]),
          ),
          TimeSeriesId: Type.Optional(
            Type.Intersect([
              TimeSeriesIdSchema,
              Type.Any({ description: 'The ID of the metric.' }),
            ]),
          ),
          IsAnomaly: Type.Optional(
            Type.Intersect([
              BooleanSchema,
              Type.Any({ description: 'Feedback on whether the metric is a legitimate anomaly.' }),
            ]),
          ),
        },
        { description: 'Feedback for an anomalous metric.' },
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
