import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StorageGateway_20130630.UpdateFileSystemAssociation'),
    }),
  ),
  validator('json', UpdateFileSystemAssociationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
