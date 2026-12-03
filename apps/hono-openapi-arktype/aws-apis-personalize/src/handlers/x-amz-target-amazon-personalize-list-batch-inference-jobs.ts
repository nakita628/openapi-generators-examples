import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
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
      'x-amz-target': "'AmazonPersonalize.ListBatchInferenceJobs'",
    }),
  ),
  validator('json', ListBatchInferenceJobsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
