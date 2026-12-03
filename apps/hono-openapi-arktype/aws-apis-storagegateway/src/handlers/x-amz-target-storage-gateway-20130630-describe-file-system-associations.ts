import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  DescribeFileSystemAssociationsOutputSchema,
  DescribeFileSystemAssociationsInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630DescribeFileSystemAssociationsHandler =
  new Hono().post(
    '/#X-Amz-Target=StorageGateway_20130630.DescribeFileSystemAssociations',
    describeRoute({
      operationId: 'DescribeFileSystemAssociations',
      description:
        'Gets the file system association information. This operation is only supported for FSx File Gateways.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeFileSystemAssociationsOutputSchema) },
          },
        },
        '480': {
          description: 'InvalidGatewayRequestException',
          content: {
            'application/json': { schema: resolver(InvalidGatewayRequestExceptionSchema) },
          },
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
        'x-amz-target': "'StorageGateway_20130630.DescribeFileSystemAssociations'",
      }),
    ),
    validator('json', DescribeFileSystemAssociationsInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
