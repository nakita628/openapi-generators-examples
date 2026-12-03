import { Elysia } from 'elysia'
import {
  DescribeCacheInputSchema,
  DescribeCacheOutputSchema,
  DiskIdSchema,
  DiskIdsSchema,
  GatewayARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  DoubleSchema,
  LongSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630DescribecacheModel } from './model'

export const xAmzTargetStoragegateway20130630Describecache = new Elysia()
  .model({
    DescribeCacheInput: DescribeCacheInputSchema,
    DescribeCacheOutput: DescribeCacheOutputSchema,
    DiskId: DiskIdSchema,
    DiskIds: DiskIdsSchema,
    GatewayARN: GatewayARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    Double: DoubleSchema,
    Long: LongSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.DescribeCache', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStoragegateway20130630DescribecacheModel.DescribeCacheHeaders,
    body: 'DescribeCacheInput',
    response: {
      200: 'DescribeCacheOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns information about the cache of a gateway. This operation is only supported in the cached volume, tape, and file gateway types.</p> <p>The response includes disk IDs that are configured as cache, and it includes the amount of cache allocated and used.</p>',
      operationId: 'DescribeCache',
    },
  })
