import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ArgumentExceptionSchema,
  DeleteInstanceProfileRequestSchema,
  DeleteInstanceProfileResultSchema,
  LimitExceededExceptionSchema,
  NotFoundExceptionSchema,
  ServiceAccountExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623DeleteinstanceprofileModel } from './model'

export const xAmzTargetDevicefarm20150623Deleteinstanceprofile = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ArgumentException: ArgumentExceptionSchema,
    DeleteInstanceProfileRequest: DeleteInstanceProfileRequestSchema,
    DeleteInstanceProfileResult: DeleteInstanceProfileResultSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    ServiceAccountException: ServiceAccountExceptionSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.DeleteInstanceProfile', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDevicefarm20150623DeleteinstanceprofileModel.DeleteInstanceProfileHeaders,
    body: 'DeleteInstanceProfileRequest',
    response: {
      200: 'DeleteInstanceProfileResult',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'LimitExceededException',
      483: 'ServiceAccountException',
    },
    detail: {
      tags: [],
      description: 'Deletes a profile that can be applied to one or more private device instances.',
      operationId: 'DeleteInstanceProfile',
    },
  })
