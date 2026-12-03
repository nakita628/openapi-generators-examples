import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  LimitExceededExceptionSchema,
  CreateAnomalySubscriptionResponseSchema,
  CreateAnomalySubscriptionRequestSchema,
  UnknownMonitorExceptionSchema,
} from '../components'

export const xAmzTargetAwsInsightsIndexServiceCreateAnomalySubscriptionHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.CreateAnomalySubscription',
  describeRoute({
    operationId: 'CreateAnomalySubscription',
    description:
      'Adds an alert subscription to a cost anomaly detection monitor. You can use each subscription to define subscribers with email or SNS notifications. Email subscribers can set an absolute or percentage threshold and a time frequency for receiving notifications. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateAnomalySubscriptionResponseSchema)),
          },
        },
      },
      '480': {
        description: 'UnknownMonitorException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnknownMonitorExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWSInsightsIndexService.CreateAnomalySubscription'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateAnomalySubscriptionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
