import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSInsightsIndexService.ProvideAnomalyFeedback'",
    }),
  ),
  validator('json', ProvideAnomalyFeedbackRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
