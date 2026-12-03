import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ArgumentExceptionSchema,
  DeleteRemoteAccessSessionRequestSchema,
  DeleteRemoteAccessSessionResultSchema,
  LimitExceededExceptionSchema,
  NotFoundExceptionSchema,
  ServiceAccountExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623DeleteremoteaccesssessionModel } from './model'

export const xAmzTargetDevicefarm20150623Deleteremoteaccesssession = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ArgumentException: ArgumentExceptionSchema,
    DeleteRemoteAccessSessionRequest: DeleteRemoteAccessSessionRequestSchema,
    DeleteRemoteAccessSessionResult: DeleteRemoteAccessSessionResultSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    ServiceAccountException: ServiceAccountExceptionSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.DeleteRemoteAccessSession', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetDevicefarm20150623DeleteremoteaccesssessionModel.DeleteRemoteAccessSessionHeaders,
    body: 'DeleteRemoteAccessSessionRequest',
    response: {
      200: 'DeleteRemoteAccessSessionResult',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'LimitExceededException',
      483: 'ServiceAccountException',
    },
    detail: {
      tags: [],
      description: 'Deletes a completed remote access session and its results.',
      operationId: 'DeleteRemoteAccessSession',
    },
  })
