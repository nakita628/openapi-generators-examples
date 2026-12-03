import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  AssociateFileSystemOutputSchema,
  AssociateFileSystemInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630AssociateFileSystemHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.AssociateFileSystem',
  describeRoute({
    operationId: 'AssociateFileSystem',
    description:
      'Associate an Amazon FSx file system with the FSx File Gateway. After the association process is complete, the file shares on the Amazon FSx file system are available for access through the gateway. This operation only supports the FSx File Gateway type.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(AssociateFileSystemOutputSchema) } },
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
      'x-amz-target': "'StorageGateway_20130630.AssociateFileSystem'",
    }),
  ),
  validator('json', AssociateFileSystemInputSchema),
  (c) => { throw new Error('Not implemented') },
)
