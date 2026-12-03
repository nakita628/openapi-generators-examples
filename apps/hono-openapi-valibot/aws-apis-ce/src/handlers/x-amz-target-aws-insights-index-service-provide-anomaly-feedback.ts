import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        content: { 'application/json': { schema: resolver(ProvideAnomalyFeedbackResponseSchema) } },
      },
      '480': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSInsightsIndexService.ProvideAnomalyFeedback'),
    }),
  ),
  validator('json', ProvideAnomalyFeedbackRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
