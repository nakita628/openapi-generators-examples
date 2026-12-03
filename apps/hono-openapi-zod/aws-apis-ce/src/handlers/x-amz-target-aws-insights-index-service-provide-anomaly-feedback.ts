import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSInsightsIndexService.ProvideAnomalyFeedback'),
    }),
  ),
  validator('json', ProvideAnomalyFeedbackRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
