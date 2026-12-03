import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  UntagResourceResponseSchema,
  UntagResourceRequestSchema,
} from '../components'

export const xAmzTargetWorkMailServiceUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.UntagResource',
  describeRoute({
    operationId: 'UntagResource',
    description: 'Untags the specified tags from the specified WorkMail organization resource.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UntagResourceResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': v.literal('WorkMailService.UntagResource'),
    }),
  ),
  validator('json', UntagResourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
