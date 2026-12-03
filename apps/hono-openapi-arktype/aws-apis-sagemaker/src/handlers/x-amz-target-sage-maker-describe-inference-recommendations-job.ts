import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.DescribeInferenceRecommendationsJob'",
    }),
  ),
  validator('json', DescribeInferenceRecommendationsJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
