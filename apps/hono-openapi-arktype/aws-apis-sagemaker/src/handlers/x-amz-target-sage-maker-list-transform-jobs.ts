import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ListTransformJobsResponseSchema, ListTransformJobsRequestSchema } from '../components'

export const xAmzTargetSageMakerListTransformJobsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListTransformJobs',
  describeRoute({
    operationId: 'ListTransformJobs',
    description: 'Lists transform jobs.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListTransformJobsResponseSchema) } },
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
      'x-amz-target': "'SageMaker.ListTransformJobs'",
    }),
  ),
  validator('json', ListTransformJobsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
