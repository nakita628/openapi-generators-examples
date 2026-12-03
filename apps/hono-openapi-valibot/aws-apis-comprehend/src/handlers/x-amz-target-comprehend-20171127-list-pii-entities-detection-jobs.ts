import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  InternalServerExceptionSchema,
  TooManyRequestsExceptionSchema,
  InvalidFilterExceptionSchema,
  ListPiiEntitiesDetectionJobsResponseSchema,
  ListPiiEntitiesDetectionJobsRequestSchema,
} from '../components'

export const xAmzTargetComprehend20171127ListPiiEntitiesDetectionJobsHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.ListPiiEntitiesDetectionJobs',
  describeRoute({
    operationId: 'ListPiiEntitiesDetectionJobs',
    description: 'Gets a list of the PII entity detection jobs that you have submitted.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListPiiEntitiesDetectionJobsResponseSchema) },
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
      'x-amz-target': v.literal('Comprehend_20171127.ListPiiEntitiesDetectionJobs'),
    }),
  ),
  validator('json', ListPiiEntitiesDetectionJobsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
