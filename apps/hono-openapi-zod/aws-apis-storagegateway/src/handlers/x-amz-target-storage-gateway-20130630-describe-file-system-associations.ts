import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-target': z.literal('StorageGateway_20130630.DescribeFileSystemAssociations'),
      }),
    ),
    validator('json', DescribeFileSystemAssociationsInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
