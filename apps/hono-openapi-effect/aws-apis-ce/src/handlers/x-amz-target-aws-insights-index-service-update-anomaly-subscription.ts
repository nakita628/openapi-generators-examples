import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  LimitExceededExceptionSchema,
  UnknownMonitorExceptionSchema,
  UnknownSubscriptionExceptionSchema,
  UpdateAnomalySubscriptionResponseSchema,
  UpdateAnomalySubscriptionRequestSchema,
} from '../components'

export const xAmzTargetAwsInsightsIndexServiceUpdateAnomalySubscriptionHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalySubscription',
  describeRoute({
    operationId: 'UpdateAnomalySubscription',
    description: 'Updates an existing cost anomaly monitor subscription. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateAnomalySubscriptionResponseSchema)),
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
        description: 'UnknownMonitorException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnknownMonitorExceptionSchema)),
          },
        },
      },
      '482': {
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
        'x-amz-target': Schema.Literal('AWSInsightsIndexService.UpdateAnomalySubscription'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateAnomalySubscriptionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
