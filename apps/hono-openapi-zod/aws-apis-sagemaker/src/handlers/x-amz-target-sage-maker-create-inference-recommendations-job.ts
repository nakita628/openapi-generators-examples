import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.CreateInferenceRecommendationsJob'),
    }),
  ),
  validator('json', CreateInferenceRecommendationsJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
