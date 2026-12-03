import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.CreateInferenceRecommendationsJob'",
    }),
  ),
  validator('json', CreateInferenceRecommendationsJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
