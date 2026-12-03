import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  DescribeCacheOutputSchema,
  DescribeCacheInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630DescribeCacheHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DescribeCache',
  describeRoute({
    operationId: 'DescribeCache',
    description:
      '<p>Returns information about the cache of a gateway. This operation is only supported in the cached volume, tape, and file gateway types.</p> <p>The response includes disk IDs that are configured as cache, and it includes the amount of cache allocated and used.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeCacheOutputSchema) } },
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
      'x-amz-target': z.literal('StorageGateway_20130630.DescribeCache'),
    }),
  ),
  validator('json', DescribeCacheInputSchema),
  (c) => { throw new Error('Not implemented') },
)
