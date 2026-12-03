import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ArgumentExceptionSchema,
  ContentTypeSchema,
  DateTimeSchema,
  LimitExceededExceptionSchema,
  ListUploadsRequestSchema,
  ListUploadsResultSchema,
  MessageSchema,
  MetadataSchema,
  NameSchema,
  NotFoundExceptionSchema,
  PaginationTokenSchema,
  SensitiveURLSchema,
  ServiceAccountExceptionSchema,
  UploadSchema,
  UploadCategorySchema,
  UploadStatusSchema,
  UploadTypeSchema,
  UploadsSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623ListuploadsModel } from './model'

export const xAmzTargetDevicefarm20150623Listuploads = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ArgumentException: ArgumentExceptionSchema,
    ContentType: ContentTypeSchema,
    DateTime: DateTimeSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListUploadsRequest: ListUploadsRequestSchema,
    ListUploadsResult: ListUploadsResultSchema,
    Message: MessageSchema,
    Metadata: MetadataSchema,
    Name: NameSchema,
    NotFoundException: NotFoundExceptionSchema,
    PaginationToken: PaginationTokenSchema,
    SensitiveURL: SensitiveURLSchema,
    ServiceAccountException: ServiceAccountExceptionSchema,
    Upload: UploadSchema,
    UploadCategory: UploadCategorySchema,
    UploadStatus: UploadStatusSchema,
    UploadType: UploadTypeSchema,
    Uploads: UploadsSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.ListUploads', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetDevicefarm20150623ListuploadsModel.ListUploadsQuery,
    headers: XAmzTargetDevicefarm20150623ListuploadsModel.ListUploadsHeaders,
    body: 'ListUploadsRequest',
    response: {
      200: 'ListUploadsResult',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'LimitExceededException',
      483: 'ServiceAccountException',
    },
    detail: {
      tags: [],
      description: 'Gets information about uploads, given an AWS Device Farm project ARN.',
      operationId: 'ListUploads',
    },
  })
