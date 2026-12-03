import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const listMetricSetsHandler = new Hono().post(
  '/ListMetricSets',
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
      AnomalyDetectorArn: Type.Optional(
        Type.String({
          pattern: 'arn:([a-z\\d-]+):.*:.*:.*:.+',
          maxLength: 256,
          description: 'The ARN of the anomaly detector containing the metrics sets to list.',
        }),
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
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
