import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputExceptionSchema,
  ListBatchInferenceJobsResponseSchema,
  ListBatchInferenceJobsRequestSchema,
  InvalidNextTokenExceptionSchema,
} from '../components'

export const xAmzTargetAmazonPersonalizeListBatchInferenceJobsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.ListBatchInferenceJobs',
  describeRoute({
    operationId: 'ListBatchInferenceJobs',
    description:
      'Gets a list of the batch inference jobs that have been performed off of a solution version.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListBatchInferenceJobsResponseSchema) } },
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
  validator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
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
      'x-amz-target': v.literal('AmazonPersonalize.ListBatchInferenceJobs'),
    }),
  ),
  validator('json', ListBatchInferenceJobsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
