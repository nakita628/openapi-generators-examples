import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { UUIDSchema, TimeSeriesIdSchema } from '../components'

export const getFeedbackHandler = new Hono().post(
  '/GetFeedback',
  tbValidator(
    'query',
    Type.Object({
      MaxResults: Type.Optional(Type.String()),
      NextToken: Type.Optional(Type.String()),
    }),
  ),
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
        },
        { description: 'An anomalous metric in an anomaly group.' },
      ),
      MaxResults: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 100,
          description: 'The maximum number of results to return.',
        }),
      ),
      NextToken: Type.Optional(
        Type.String({
          pattern: '.*\\S.*',
          minLength: 1,
          maxLength: 3000,
          description:
            "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
