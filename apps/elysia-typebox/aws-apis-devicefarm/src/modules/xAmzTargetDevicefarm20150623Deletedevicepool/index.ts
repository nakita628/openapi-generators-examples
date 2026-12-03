import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ArgumentExceptionSchema,
  DeleteDevicePoolRequestSchema,
  DeleteDevicePoolResultSchema,
  LimitExceededExceptionSchema,
  NotFoundExceptionSchema,
  ServiceAccountExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623DeletedevicepoolModel } from './model'

export const xAmzTargetDevicefarm20150623Deletedevicepool = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ArgumentException: ArgumentExceptionSchema,
    DeleteDevicePoolRequest: DeleteDevicePoolRequestSchema,
    DeleteDevicePoolResult: DeleteDevicePoolResultSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    ServiceAccountException: ServiceAccountExceptionSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.DeleteDevicePool', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDevicefarm20150623DeletedevicepoolModel.DeleteDevicePoolHeaders,
    body: 'DeleteDevicePoolRequest',
    response: {
      200: 'DeleteDevicePoolResult',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'LimitExceededException',
      483: 'ServiceAccountException',
    },
    detail: {
      tags: [],
      description:
        'Deletes a device pool given the pool ARN. Does not allow deletion of curated pools owned by the system.',
      operationId: 'DeleteDevicePool',
    },
  })
