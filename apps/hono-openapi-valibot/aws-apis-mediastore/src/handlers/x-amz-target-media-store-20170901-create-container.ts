import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CreateContainerOutputSchema,
  CreateContainerInputSchema,
  ContainerInUseExceptionSchema,
  LimitExceededExceptionSchema,
  InternalServerErrorSchema,
} from '../components'

export const xAmzTargetMediaStore20170901CreateContainerHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.CreateContainer',
  describeRoute({
    operationId: 'CreateContainer',
    description:
      'Creates a storage container to hold objects. A container is similar to a bucket in the Amazon S3 service.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateContainerOutputSchema) } },
      },
      '480': {
        description: 'ContainerInUseException',
        content: { 'application/json': { schema: resolver(ContainerInUseExceptionSchema) } },
      },
      '481': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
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
      'x-amz-target': v.literal('MediaStore_20170901.CreateContainer'),
    }),
  ),
  validator('json', CreateContainerInputSchema),
  (c) => { throw new Error('Not implemented') },
)
