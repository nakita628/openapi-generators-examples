import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ArgumentExceptionSchema,
  ContentTypeSchema,
  DateTimeSchema,
  GetUploadRequestSchema,
  GetUploadResultSchema,
  LimitExceededExceptionSchema,
  MessageSchema,
  MetadataSchema,
  NameSchema,
  NotFoundExceptionSchema,
  SensitiveURLSchema,
  ServiceAccountExceptionSchema,
  UploadSchema,
  UploadCategorySchema,
  UploadStatusSchema,
  UploadTypeSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623GetuploadModel } from './model'

export const xAmzTargetDevicefarm20150623Getupload = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ArgumentException: ArgumentExceptionSchema,
    ContentType: ContentTypeSchema,
    DateTime: DateTimeSchema,
    GetUploadRequest: GetUploadRequestSchema,
    GetUploadResult: GetUploadResultSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Message: MessageSchema,
    Metadata: MetadataSchema,
    Name: NameSchema,
    NotFoundException: NotFoundExceptionSchema,
    SensitiveURL: SensitiveURLSchema,
    ServiceAccountException: ServiceAccountExceptionSchema,
    Upload: UploadSchema,
    UploadCategory: UploadCategorySchema,
    UploadStatus: UploadStatusSchema,
    UploadType: UploadTypeSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.GetUpload', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDevicefarm20150623GetuploadModel.GetUploadHeaders,
    body: 'GetUploadRequest',
    response: {
      200: 'GetUploadResult',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'LimitExceededException',
      483: 'ServiceAccountException',
    },
    detail: {
      tags: [],
      description: 'Gets information about an upload.',
      operationId: 'GetUpload',
    },
  })
