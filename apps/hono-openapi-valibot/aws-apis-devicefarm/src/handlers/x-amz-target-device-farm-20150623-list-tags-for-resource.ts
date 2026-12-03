import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ArgumentExceptionSchema,
  NotFoundExceptionSchema,
  TagOperationExceptionSchema,
  ListTagsForResourceResponseSchema,
  ListTagsForResourceRequestSchema,
} from '../components'

export const xAmzTargetDeviceFarm20150623ListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.ListTagsForResource',
  describeRoute({
    operationId: 'ListTagsForResource',
    description: 'List the tags for an AWS Device Farm resource.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListTagsForResourceResponseSchema) } },
      },
      '480': {
        description: 'ArgumentException',
        content: { 'application/json': { schema: resolver(ArgumentExceptionSchema) } },
      },
      '481': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
      '482': {
        description: 'TagOperationException',
        content: { 'application/json': { schema: resolver(TagOperationExceptionSchema) } },
      },
    },
  }),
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
      'x-amz-target': v.literal('DeviceFarm_20150623.ListTagsForResource'),
    }),
  ),
  validator('json', ListTagsForResourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
