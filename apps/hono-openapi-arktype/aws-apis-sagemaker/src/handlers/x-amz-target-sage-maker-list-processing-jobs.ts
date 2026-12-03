import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ListProcessingJobsResponseSchema, ListProcessingJobsRequestSchema } from '../components'

export const xAmzTargetSageMakerListProcessingJobsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListProcessingJobs',
  describeRoute({
    operationId: 'ListProcessingJobs',
    description: 'Lists processing jobs that satisfy various filters.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListProcessingJobsResponseSchema) } },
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
      'x-amz-target': "'SageMaker.ListProcessingJobs'",
    }),
  ),
  validator('json', ListProcessingJobsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
