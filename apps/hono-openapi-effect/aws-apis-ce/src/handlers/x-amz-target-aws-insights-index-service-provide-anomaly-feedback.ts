import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  LimitExceededExceptionSchema,
  ProvideAnomalyFeedbackResponseSchema,
  ProvideAnomalyFeedbackRequestSchema,
} from '../components'

export const xAmzTargetAwsInsightsIndexServiceProvideAnomalyFeedbackHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.ProvideAnomalyFeedback',
  describeRoute({
    operationId: 'ProvideAnomalyFeedback',
    description: 'Modifies the feedback property of a given cost anomaly. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ProvideAnomalyFeedbackResponseSchema)),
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
        'x-amz-target': Schema.Literal('AWSInsightsIndexService.ProvideAnomalyFeedback'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ProvideAnomalyFeedbackRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
