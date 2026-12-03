import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  UpdateFileSystemAssociationOutputSchema,
  UpdateFileSystemAssociationInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630UpdateFileSystemAssociationHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.UpdateFileSystemAssociation',
  describeRoute({
    operationId: 'UpdateFileSystemAssociation',
    description:
      'Updates a file system association. This operation is only supported in the FSx File Gateways.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(UpdateFileSystemAssociationOutputSchema) },
        },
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
      'x-amz-target': "'StorageGateway_20130630.UpdateFileSystemAssociation'",
    }),
  ),
  validator('json', UpdateFileSystemAssociationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
