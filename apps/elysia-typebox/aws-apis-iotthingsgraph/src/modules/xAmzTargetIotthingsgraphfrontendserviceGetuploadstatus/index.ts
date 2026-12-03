import { Elysia } from 'elysia'
import {
  ArnSchema,
  GetUploadStatusRequestSchema,
  GetUploadStatusResponseSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  NamespaceNameSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  StringListSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  UploadIdSchema,
  UploadStatusSchema,
  VersionSchema,
} from '../../components/schemas'
import { XAmzTargetIotthingsgraphfrontendserviceGetuploadstatusModel } from './model'

export const xAmzTargetIotthingsgraphfrontendserviceGetuploadstatus = new Elysia()
  .model({
    Arn: ArnSchema,
    GetUploadStatusRequest: GetUploadStatusRequestSchema,
    GetUploadStatusResponse: GetUploadStatusResponseSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NamespaceName: NamespaceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    StringList: StringListSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    UploadId: UploadIdSchema,
    UploadStatus: UploadStatusSchema,
    Version: VersionSchema,
  })
  .post('/#X-Amz-Target=IotThingsGraphFrontEndService.GetUploadStatus', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetIotthingsgraphfrontendserviceGetuploadstatusModel.GetUploadStatusHeaders,
    body: 'GetUploadStatusRequest',
    response: {
      200: 'GetUploadStatusResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalFailureException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Gets the status of the specified upload.',
      operationId: 'GetUploadStatus',
    },
  })
