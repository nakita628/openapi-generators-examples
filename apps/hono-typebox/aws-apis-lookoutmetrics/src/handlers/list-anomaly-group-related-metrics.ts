import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const listAnomalyGroupRelatedMetricsHandler = new Hono().post(
  '/ListAnomalyGroupRelatedMetrics',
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
      AnomalyGroupId: Type.String({
        pattern: '[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}',
        maxLength: 63,
        description: 'The ID of the anomaly group.',
      }),
      RelationshipTypeFilter: Type.Optional(
        Type.Union(
          [
            Type.Literal('CAUSE_OF_INPUT_ANOMALY_GROUP'),
            Type.Literal('EFFECT_OF_INPUT_ANOMALY_GROUP'),
          ],
          {
            description:
              'Filter for potential causes (<code>CAUSE_OF_INPUT_ANOMALY_GROUP</code>) or downstream effects (<code>EFFECT_OF_INPUT_ANOMALY_GROUP</code>) of the anomaly group.',
          },
        ),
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
