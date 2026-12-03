import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
      'x-amz-target': v.literal('SageMaker.ListInferenceRecommendationsJobSteps'),
    }),
  ),
  validator('json', ListInferenceRecommendationsJobStepsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
