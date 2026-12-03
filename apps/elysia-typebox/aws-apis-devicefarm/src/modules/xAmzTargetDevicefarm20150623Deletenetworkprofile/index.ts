import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ArgumentExceptionSchema,
  DeleteNetworkProfileRequestSchema,
  DeleteNetworkProfileResultSchema,
  LimitExceededExceptionSchema,
  NotFoundExceptionSchema,
  ServiceAccountExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623DeletenetworkprofileModel } from './model'

export const xAmzTargetDevicefarm20150623Deletenetworkprofile = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ArgumentException: ArgumentExceptionSchema,
    DeleteNetworkProfileRequest: DeleteNetworkProfileRequestSchema,
    DeleteNetworkProfileResult: DeleteNetworkProfileResultSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    ServiceAccountException: ServiceAccountExceptionSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.DeleteNetworkProfile', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDevicefarm20150623DeletenetworkprofileModel.DeleteNetworkProfileHeaders,
    body: 'DeleteNetworkProfileRequest',
    response: {
      200: 'DeleteNetworkProfileResult',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'LimitExceededException',
      483: 'ServiceAccountException',
    },
    detail: {
      tags: [],
      description: 'Deletes a network profile.',
      operationId: 'DeleteNetworkProfile',
    },
  })
