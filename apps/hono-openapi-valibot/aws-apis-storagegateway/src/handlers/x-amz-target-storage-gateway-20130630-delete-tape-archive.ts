import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('StorageGateway_20130630.DeleteTapeArchive'),
    }),
  ),
  validator('json', DeleteTapeArchiveInputSchema),
  (c) => { throw new Error('Not implemented') },
)
