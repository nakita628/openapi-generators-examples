import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ArgumentExceptionSchema,
  BooleanSchema,
  ContentTypeSchema,
  DateTimeSchema,
  LimitExceededExceptionSchema,
  MessageSchema,
  MetadataSchema,
  NameSchema,
  NotFoundExceptionSchema,
  SensitiveURLSchema,
  ServiceAccountExceptionSchema,
  UpdateUploadRequestSchema,
  UpdateUploadResultSchema,
  UploadSchema,
  UploadCategorySchema,
  UploadStatusSchema,
  UploadTypeSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623UpdateuploadModel } from './model'

export const xAmzTargetDevicefarm20150623Updateupload = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ArgumentException: ArgumentExceptionSchema,
    Boolean: BooleanSchema,
    ContentType: ContentTypeSchema,
    DateTime: DateTimeSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Message: MessageSchema,
    Metadata: MetadataSchema,
    Name: NameSchema,
    NotFoundException: NotFoundExceptionSchema,
    SensitiveURL: SensitiveURLSchema,
    ServiceAccountException: ServiceAccountExceptionSchema,
    UpdateUploadRequest: UpdateUploadRequestSchema,
    UpdateUploadResult: UpdateUploadResultSchema,
    Upload: UploadSchema,
    UploadCategory: UploadCategorySchema,
    UploadStatus: UploadStatusSchema,
    UploadType: UploadTypeSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.UpdateUpload', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDevicefarm20150623UpdateuploadModel.UpdateUploadHeaders,
    body: 'UpdateUploadRequest',
    response: {
      200: 'UpdateUploadResult',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'LimitExceededException',
      483: 'ServiceAccountException',
    },
    detail: {
      tags: [],
      description: 'Updates an uploaded test spec.',
      operationId: 'UpdateUpload',
    },
  })
