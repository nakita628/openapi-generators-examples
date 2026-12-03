import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  InternalServerExceptionSchema,
  TooManyRequestsExceptionSchema,
  InvalidFilterExceptionSchema,
  ListDominantLanguageDetectionJobsResponseSchema,
  ListDominantLanguageDetectionJobsRequestSchema,
} from '../components'

export const xAmzTargetComprehend20171127ListDominantLanguageDetectionJobsHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.ListDominantLanguageDetectionJobs',
  describeRoute({
    operationId: 'ListDominantLanguageDetectionJobs',
    description: 'Gets a list of the dominant language detection jobs that you have submitted.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListDominantLanguageDetectionJobsResponseSchema) },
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
      'x-amz-target': "'Comprehend_20171127.ListDominantLanguageDetectionJobs'",
    }),
  ),
  validator('json', ListDominantLanguageDetectionJobsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
