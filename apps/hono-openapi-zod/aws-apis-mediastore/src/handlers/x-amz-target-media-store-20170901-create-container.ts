import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('MediaStore_20170901.CreateContainer'),
    }),
  ),
  validator('json', CreateContainerInputSchema),
  (c) => { throw new Error('Not implemented') },
)
