import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundSchema,
  ListInferenceRecommendationsJobStepsResponseSchema,
  ListInferenceRecommendationsJobStepsRequestSchema,
} from '../components'

export const xAmzTargetSageMakerListInferenceRecommendationsJobStepsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobSteps',
  describeRoute({
    operationId: 'ListInferenceRecommendationsJobSteps',
    description:
      '<p>Returns a list of the subtasks for an Inference Recommender job.</p> <p>The supported subtasks are benchmarks, which evaluate the performance of your model on different instance types.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(ListInferenceRecommendationsJobStepsResponseSchema),
          },
        },
      },
      '480': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('SageMaker.ListInferenceRecommendationsJobSteps'),
    }),
  ),
  validator('json', ListInferenceRecommendationsJobStepsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
