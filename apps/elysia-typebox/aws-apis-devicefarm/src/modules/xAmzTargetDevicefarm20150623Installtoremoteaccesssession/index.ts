import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ArgumentExceptionSchema,
  ContentTypeSchema,
  DateTimeSchema,
  InstallToRemoteAccessSessionRequestSchema,
  InstallToRemoteAccessSessionResultSchema,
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
import { XAmzTargetDevicefarm20150623InstalltoremoteaccesssessionModel } from './model'

export const xAmzTargetDevicefarm20150623Installtoremoteaccesssession = new Elysia()
  .model({
    AmazonResourceName: AmazonResourceNameSchema,
    ArgumentException: ArgumentExceptionSchema,
    ContentType: ContentTypeSchema,
    DateTime: DateTimeSchema,
    InstallToRemoteAccessSessionRequest: InstallToRemoteAccessSessionRequestSchema,
    InstallToRemoteAccessSessionResult: InstallToRemoteAccessSessionResultSchema,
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
  .post(
    '/#X-Amz-Target=DeviceFarm_20150623.InstallToRemoteAccessSession',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetDevicefarm20150623InstalltoremoteaccesssessionModel.InstallToRemoteAccessSessionHeaders,
      body: 'InstallToRemoteAccessSessionRequest',
      response: {
        200: 'InstallToRemoteAccessSessionResult',
        480: 'ArgumentException',
        481: 'NotFoundException',
        482: 'LimitExceededException',
        483: 'ServiceAccountException',
      },
      detail: {
        tags: [],
        description:
          'Installs an application to the device in a remote access session. For Android applications, the file must be in .apk format. For iOS applications, the file must be in .ipa format.',
        operationId: 'InstallToRemoteAccessSession',
      },
    },
  )
