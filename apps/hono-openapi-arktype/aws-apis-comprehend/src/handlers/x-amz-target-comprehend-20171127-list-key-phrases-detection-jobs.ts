import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  InternalServerExceptionSchema,
  TooManyRequestsExceptionSchema,
  InvalidFilterExceptionSchema,
  ListKeyPhrasesDetectionJobsResponseSchema,
  ListKeyPhrasesDetectionJobsRequestSchema,
} from '../components'

export const xAmzTargetComprehend20171127ListKeyPhrasesDetectionJobsHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.ListKeyPhrasesDetectionJobs',
  describeRoute({
    operationId: 'ListKeyPhrasesDetectionJobs',
    description: 'Get a list of key phrase detection jobs that you have submitted.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListKeyPhrasesDetectionJobsResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
      },
      '482': {
        description: 'InvalidFilterException',
        content: { 'application/json': { schema: resolver(InvalidFilterExceptionSchema) } },
      },
      '483': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
      'x-amz-target': "'Comprehend_20171127.ListKeyPhrasesDetectionJobs'",
    }),
  ),
  validator('json', ListKeyPhrasesDetectionJobsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
