import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      'x-amz-target': v.literal('SageMaker.ListLabelingJobs'),
    }),
  ),
  validator('json', ListLabelingJobsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
