import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ArgumentExceptionSchema,
  DeleteUploadRequestSchema,
  DeleteUploadResultSchema,
  LimitExceededExceptionSchema,
  NotFoundExceptionSchema,
  ServiceAccountExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623DeleteuploadModel } from './model'

export const xAmzTargetDevicefarm20150623Deleteupload = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ArgumentException: ArgumentExceptionSchema,
    DeleteUploadRequest: DeleteUploadRequestSchema,
    DeleteUploadResult: DeleteUploadResultSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    ServiceAccountException: ServiceAccountExceptionSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.DeleteUpload', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDevicefarm20150623DeleteuploadModel.DeleteUploadHeaders,
    body: 'DeleteUploadRequest',
    response: {
      200: 'DeleteUploadResult',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'LimitExceededException',
      483: 'ServiceAccountException',
    },
    detail: {
      tags: [],
      description: 'Deletes an upload given the upload ARN.',
      operationId: 'DeleteUpload',
    },
  })
