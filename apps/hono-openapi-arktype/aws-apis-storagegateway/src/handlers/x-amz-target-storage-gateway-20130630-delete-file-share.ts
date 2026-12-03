import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  DeleteFileShareOutputSchema,
  DeleteFileShareInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630DeleteFileShareHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DeleteFileShare',
  describeRoute({
    operationId: 'DeleteFileShare',
    description:
      'Deletes a file share from an S3 File Gateway. This operation is only supported for S3 File Gateways.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteFileShareOutputSchema) } },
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
      'x-amz-target': "'StorageGateway_20130630.DeleteFileShare'",
    }),
  ),
  validator('json', DeleteFileShareInputSchema),
  (c) => { throw new Error('Not implemented') },
)
