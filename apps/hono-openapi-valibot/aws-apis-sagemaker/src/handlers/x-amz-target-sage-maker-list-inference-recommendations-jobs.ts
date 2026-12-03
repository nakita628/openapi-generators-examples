import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      'x-amz-target': v.literal('SageMaker.ListInferenceRecommendationsJobs'),
    }),
  ),
  validator('json', ListInferenceRecommendationsJobsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
