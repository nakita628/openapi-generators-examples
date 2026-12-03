import { Elysia } from 'elysia'
import {
  AddCacheInputSchema,
  AddCacheOutputSchema,
  DiskIdSchema,
  DiskIdsSchema,
  GatewayARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630AddcacheModel } from './model'

export const xAmzTargetStoragegateway20130630Addcache = new Elysia()
  .model({
    AddCacheInput: AddCacheInputSchema,
    AddCacheOutput: AddCacheOutputSchema,
    DiskId: DiskIdSchema,
    DiskIds: DiskIdsSchema,
    GatewayARN: GatewayARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.AddCache', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStoragegateway20130630AddcacheModel.AddCacheHeaders,
    body: 'AddCacheInput',
    response: {
      200: 'AddCacheOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        '<p>Configures one or more gateway local disks as cache for a gateway. This operation is only supported in the cached volume, tape, and file gateway type (see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/StorageGatewayConcepts.html">How Storage Gateway works (architecture)</a>.</p> <p>In the request, you specify the gateway Amazon Resource Name (ARN) to which you want to add cache, and one or more disk IDs that you want to configure as cache.</p>',
      operationId: 'AddCache',
    },
  })
