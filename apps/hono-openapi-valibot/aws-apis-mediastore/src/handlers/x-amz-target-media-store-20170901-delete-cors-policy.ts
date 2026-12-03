import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ContainerInUseExceptionSchema,
  InternalServerErrorSchema,
  ContainerNotFoundExceptionSchema,
  DeleteCorsPolicyOutputSchema,
  DeleteCorsPolicyInputSchema,
  CorsPolicyNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetMediaStore20170901DeleteCorsPolicyHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.DeleteCorsPolicy',
  describeRoute({
    operationId: 'DeleteCorsPolicy',
    description:
      '<p>Deletes the cross-origin resource sharing (CORS) configuration information that is set for the container.</p> <p>To use this operation, you must have permission to perform the <code>MediaStore:DeleteCorsPolicy</code> action. The container owner has this permission by default and can grant this permission to others.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteCorsPolicyOutputSchema) } },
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
        description: 'CorsPolicyNotFoundException',
        content: { 'application/json': { schema: resolver(CorsPolicyNotFoundExceptionSchema) } },
      },
      '483': {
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
      'x-amz-target': v.literal('MediaStore_20170901.DeleteCorsPolicy'),
    }),
  ),
  validator('json', DeleteCorsPolicyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
