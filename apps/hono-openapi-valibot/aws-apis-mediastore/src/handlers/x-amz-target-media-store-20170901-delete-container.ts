import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ContainerInUseExceptionSchema,
  InternalServerErrorSchema,
  DeleteContainerOutputSchema,
  DeleteContainerInputSchema,
  ContainerNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetMediaStore20170901DeleteContainerHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.DeleteContainer',
  describeRoute({
    operationId: 'DeleteContainer',
    description:
      'Deletes the specified container. Before you make a <code>DeleteContainer</code> request, delete any objects in the container or in any folders in the container. You can delete only empty containers. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteContainerOutputSchema) } },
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
      'x-amz-target': v.literal('MediaStore_20170901.DeleteContainer'),
    }),
  ),
  validator('json', DeleteContainerInputSchema),
  (c) => { throw new Error('Not implemented') },
)
