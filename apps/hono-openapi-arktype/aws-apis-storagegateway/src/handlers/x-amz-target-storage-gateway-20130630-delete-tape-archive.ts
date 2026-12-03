import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StorageGateway_20130630.DeleteTapeArchive'",
    }),
  ),
  validator('json', DeleteTapeArchiveInputSchema),
  (c) => { throw new Error('Not implemented') },
)
