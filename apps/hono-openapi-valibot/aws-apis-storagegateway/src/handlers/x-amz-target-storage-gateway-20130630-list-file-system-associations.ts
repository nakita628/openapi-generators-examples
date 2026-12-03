import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ Limit: v.string(), Marker: v.string() }))),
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
      'x-amz-target': v.literal('StorageGateway_20130630.ListFileSystemAssociations'),
    }),
  ),
  validator('json', ListFileSystemAssociationsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
