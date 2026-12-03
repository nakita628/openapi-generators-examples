import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ListExecutorsResponseSchema,
  ListExecutorsRequestSchema,
} from '../components'

export const xAmzTargetAmazonAthenaListExecutorsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.ListExecutors',
  describeRoute({
    operationId: 'ListExecutors',
    description:
      'Lists, in descending order, the executors that joined a session. Newer executors are listed first; older executors are listed later. The result can be optionally filtered by state.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListExecutorsResponseSchema) } },
      },
      '480': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '481': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': v.literal('AmazonAthena.ListExecutors'),
    }),
  ),
  validator('json', ListExecutorsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
