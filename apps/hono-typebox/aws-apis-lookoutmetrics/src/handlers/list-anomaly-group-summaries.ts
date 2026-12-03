import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const listAnomalyGroupSummariesHandler = new Hono().post(
  '/ListAnomalyGroupSummaries',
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
      SensitivityThreshold: Type.Integer({
        minimum: 0,
        maximum: 100,
        description: 'The minimum severity score for inclusion in the output.',
      }),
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
