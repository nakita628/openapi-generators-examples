import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListBatchSegmentJobsResponseSchema,
  ListBatchSegmentJobsRequestSchema,
} from '../components'

export const xAmzTargetAmazonPersonalizeListBatchSegmentJobsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.ListBatchSegmentJobs',
  describeRoute({
    operationId: 'ListBatchSegmentJobs',
    description:
      'Gets a list of the batch segment jobs that have been performed off of a solution version that you specify.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListBatchSegmentJobsResponseSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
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
      'x-amz-target': z.literal('AmazonPersonalize.ListBatchSegmentJobs'),
    }),
  ),
  validator('json', ListBatchSegmentJobsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
