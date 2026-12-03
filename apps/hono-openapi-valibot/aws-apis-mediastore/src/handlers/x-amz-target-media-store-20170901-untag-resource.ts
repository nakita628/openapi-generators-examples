import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ContainerInUseExceptionSchema,
  InternalServerErrorSchema,
  ContainerNotFoundExceptionSchema,
  UntagResourceOutputSchema,
  UntagResourceInputSchema,
} from '../components'

export const xAmzTargetMediaStore20170901UntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.UntagResource',
  describeRoute({
    operationId: 'UntagResource',
    description:
      'Removes tags from the specified container. You can specify one or more tags to remove. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UntagResourceOutputSchema) } },
      },
      '480': {
        description: 'ContainerInUseException',
        content: { 'application/json': { schema: resolver(ContainerInUseExceptionSchema) } },
      },
      '481': {
        description: 'ContainerNotFoundException',
        content: { 'application/json': { schema: resolver(ContainerNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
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
      'x-amz-target': v.literal('MediaStore_20170901.UntagResource'),
    }),
  ),
  validator('json', UntagResourceInputSchema),
  (c) => { throw new Error('Not implemented') },
)
