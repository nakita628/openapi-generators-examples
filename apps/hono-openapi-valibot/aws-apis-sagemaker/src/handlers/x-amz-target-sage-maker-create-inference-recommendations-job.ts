import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceLimitExceededSchema,
  ResourceInUseSchema,
  CreateInferenceRecommendationsJobResponseSchema,
  CreateInferenceRecommendationsJobRequestSchema,
} from '../components'

export const xAmzTargetSageMakerCreateInferenceRecommendationsJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateInferenceRecommendationsJob',
  describeRoute({
    operationId: 'CreateInferenceRecommendationsJob',
    description:
      'Starts a recommendation job. You can create either an instance recommendation or load test job.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(CreateInferenceRecommendationsJobResponseSchema) },
        },
      },
      '480': {
        description: 'ResourceInUse',
        content: { 'application/json': { schema: resolver(ResourceInUseSchema) } },
      },
      '481': {
        description: 'ResourceLimitExceeded',
        content: { 'application/json': { schema: resolver(ResourceLimitExceededSchema) } },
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
      'x-amz-target': v.literal('SageMaker.CreateInferenceRecommendationsJob'),
    }),
  ),
  validator('json', CreateInferenceRecommendationsJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
