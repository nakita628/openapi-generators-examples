import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  DeleteTapeOutputSchema,
  DeleteTapeInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630DeleteTapeHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DeleteTape',
  describeRoute({
    operationId: 'DeleteTape',
    description:
      'Deletes the specified virtual tape. This operation is only supported in the tape gateway type.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteTapeOutputSchema) } },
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
      'x-amz-target': "'StorageGateway_20130630.DeleteTape'",
    }),
  ),
  validator('json', DeleteTapeInputSchema),
  (c) => { throw new Error('Not implemented') },
)
