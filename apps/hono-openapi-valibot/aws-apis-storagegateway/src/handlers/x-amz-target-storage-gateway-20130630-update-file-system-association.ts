import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('StorageGateway_20130630.UpdateFileSystemAssociation'),
    }),
  ),
  validator('json', UpdateFileSystemAssociationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
