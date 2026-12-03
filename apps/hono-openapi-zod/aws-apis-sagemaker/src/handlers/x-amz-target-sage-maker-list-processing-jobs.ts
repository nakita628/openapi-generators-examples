import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('SageMaker.ListProcessingJobs'),
    }),
  ),
  validator('json', ListProcessingJobsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
