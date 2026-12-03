import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ArgumentExceptionSchema,
  ContentTypeSchema,
  CreateUploadRequestSchema,
  CreateUploadResultSchema,
  DateTimeSchema,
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
import { XAmzTargetDevicefarm20150623CreateuploadModel } from './model'

export const xAmzTargetDevicefarm20150623Createupload = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ArgumentException: ArgumentExceptionSchema,
    ContentType: ContentTypeSchema,
    CreateUploadRequest: CreateUploadRequestSchema,
    CreateUploadResult: CreateUploadResultSchema,
    DateTime: DateTimeSchema,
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
  .post('/#X-Amz-Target=DeviceFarm_20150623.CreateUpload', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDevicefarm20150623CreateuploadModel.CreateUploadHeaders,
    body: 'CreateUploadRequest',
    response: {
      200: 'CreateUploadResult',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'LimitExceededException',
      483: 'ServiceAccountException',
    },
    detail: {
      tags: [],
      description: 'Uploads an app or test scripts.',
      operationId: 'CreateUpload',
    },
  })
