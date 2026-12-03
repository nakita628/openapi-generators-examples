import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundSchema,
  DescribeInferenceRecommendationsJobResponseSchema,
  DescribeInferenceRecommendationsJobRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeInferenceRecommendationsJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeInferenceRecommendationsJob',
  describeRoute({
    operationId: 'DescribeInferenceRecommendationsJob',
    description:
      'Provides the results of the Inference Recommender job. One or more recommendation jobs are returned.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(DescribeInferenceRecommendationsJobResponseSchema),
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
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('SageMaker.DescribeInferenceRecommendationsJob'),
    }),
  ),
  validator('json', DescribeInferenceRecommendationsJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
