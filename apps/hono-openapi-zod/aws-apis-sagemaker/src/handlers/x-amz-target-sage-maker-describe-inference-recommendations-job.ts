import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.DescribeInferenceRecommendationsJob'),
    }),
  ),
  validator('json', DescribeInferenceRecommendationsJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
