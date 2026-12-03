import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  LimitExceededExceptionSchema,
  DeleteAnomalySubscriptionResponseSchema,
  DeleteAnomalySubscriptionRequestSchema,
  UnknownSubscriptionExceptionSchema,
} from '../components'

export const xAmzTargetAwsInsightsIndexServiceDeleteAnomalySubscriptionHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalySubscription',
  describeRoute({
    operationId: 'DeleteAnomalySubscription',
    description: 'Deletes a cost anomaly subscription. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteAnomalySubscriptionResponseSchema)),
          },
        },
      },
      '480': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'UnknownSubscriptionException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnknownSubscriptionExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('AWSInsightsIndexService.DeleteAnomalySubscription'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteAnomalySubscriptionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
