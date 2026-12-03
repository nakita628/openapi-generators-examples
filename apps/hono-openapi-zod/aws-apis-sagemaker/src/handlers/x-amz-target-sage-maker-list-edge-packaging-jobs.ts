import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      'x-amz-target': z.literal('SageMaker.ListEdgePackagingJobs'),
    }),
  ),
  validator('json', ListEdgePackagingJobsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
