import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ListLabelingJobsResponseSchema, ListLabelingJobsRequestSchema } from '../components'

export const xAmzTargetSageMakerListLabelingJobsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListLabelingJobs',
  describeRoute({
    operationId: 'ListLabelingJobs',
    description: 'Gets a list of labeling jobs.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListLabelingJobsResponseSchema) } },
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
      'x-amz-target': "'SageMaker.ListLabelingJobs'",
    }),
  ),
  validator('json', ListLabelingJobsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
