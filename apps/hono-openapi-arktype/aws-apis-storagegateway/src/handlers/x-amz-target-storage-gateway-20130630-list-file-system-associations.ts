import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  ListFileSystemAssociationsOutputSchema,
  ListFileSystemAssociationsInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630ListFileSystemAssociationsHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.ListFileSystemAssociations',
  describeRoute({
    operationId: 'ListFileSystemAssociations',
    description:
      'Gets a list of <code>FileSystemAssociationSummary</code> objects. Each object contains a summary of a file system association. This operation is only supported for FSx File Gateways.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListFileSystemAssociationsOutputSchema) },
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
  validator('query', type({ 'Limit?': 'string', 'Marker?': 'string' })),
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
      'x-amz-target': "'StorageGateway_20130630.ListFileSystemAssociations'",
    }),
  ),
  validator('json', ListFileSystemAssociationsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
