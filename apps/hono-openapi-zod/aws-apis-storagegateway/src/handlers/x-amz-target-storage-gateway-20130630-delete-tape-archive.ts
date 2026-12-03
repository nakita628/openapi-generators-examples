import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  DeleteTapeArchiveOutputSchema,
  DeleteTapeArchiveInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630DeleteTapeArchiveHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DeleteTapeArchive',
  describeRoute({
    operationId: 'DeleteTapeArchive',
    description:
      'Deletes the specified virtual tape from the virtual tape shelf (VTS). This operation is only supported in the tape gateway type.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteTapeArchiveOutputSchema) } },
      },
      '480': {
        description: 'InvalidGatewayRequestException',
        content: { 'application/json': { schema: resolver(InvalidGatewayRequestExceptionSchema) } },
      },
      '481': {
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
      'x-amz-target': z.literal('StorageGateway_20130630.DeleteTapeArchive'),
    }),
  ),
  validator('json', DeleteTapeArchiveInputSchema),
  (c) => { throw new Error('Not implemented') },
)
