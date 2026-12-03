import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ListEdgePackagingJobsResponseSchema,
  ListEdgePackagingJobsRequestSchema,
} from '../components'

export const xAmzTargetSageMakerListEdgePackagingJobsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListEdgePackagingJobs',
  describeRoute({
    operationId: 'ListEdgePackagingJobs',
    description: 'Returns a list of edge packaging jobs.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListEdgePackagingJobsResponseSchema) } },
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
      'x-amz-target': "'SageMaker.ListEdgePackagingJobs'",
    }),
  ),
  validator('json', ListEdgePackagingJobsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
