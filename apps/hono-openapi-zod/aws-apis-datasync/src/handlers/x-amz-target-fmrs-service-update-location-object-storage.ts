import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRequestExceptionSchema,
  InternalExceptionSchema,
  UpdateLocationObjectStorageResponseSchema,
  UpdateLocationObjectStorageRequestSchema,
} from '../components'

export const xAmzTargetFmrsServiceUpdateLocationObjectStorageHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.UpdateLocationObjectStorage',
  describeRoute({
    operationId: 'UpdateLocationObjectStorage',
    description:
      'Updates some parameters of an existing object storage location that DataSync accesses for a transfer. For information about creating a self-managed object storage location, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-object-location.html">Creating a location for object storage</a>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(UpdateLocationObjectStorageResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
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
      'x-amz-target': z.literal('FmrsService.UpdateLocationObjectStorage'),
    }),
  ),
  validator('json', UpdateLocationObjectStorageRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
