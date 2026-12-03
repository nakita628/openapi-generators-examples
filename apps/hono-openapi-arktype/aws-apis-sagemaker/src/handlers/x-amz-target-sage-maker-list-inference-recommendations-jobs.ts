import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ListInferenceRecommendationsJobsResponseSchema,
  ListInferenceRecommendationsJobsRequestSchema,
} from '../components'

export const xAmzTargetSageMakerListInferenceRecommendationsJobsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobs',
  describeRoute({
    operationId: 'ListInferenceRecommendationsJobs',
    description: 'Lists recommendation jobs that satisfy various filters.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListInferenceRecommendationsJobsResponseSchema) },
        },
      },
    },
  }),
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'SageMaker.ListInferenceRecommendationsJobs'",
    }),
  ),
  validator('json', ListInferenceRecommendationsJobsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
