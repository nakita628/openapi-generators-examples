import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  ListLogPatternSetsResponseSchema,
  ListLogPatternSetsRequestSchema,
} from '../components'

export const xAmzTargetEc2WindowsBarleyServiceListLogPatternSetsHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.ListLogPatternSets',
  describeRoute({
    operationId: 'ListLogPatternSets',
    description: 'Lists the log pattern sets in the specific application.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListLogPatternSetsResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '482': {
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
      'x-amz-target': v.literal('EC2WindowsBarleyService.ListLogPatternSets'),
    }),
  ),
  validator('json', ListLogPatternSetsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
