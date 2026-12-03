import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AuthorizationExceptionSchema,
  DateTimeSchema,
  GetLicenseConversionTaskRequestSchema,
  GetLicenseConversionTaskResponseSchema,
  InvalidParameterValueExceptionSchema,
  LicenseConversionContextSchema,
  LicenseConversionTaskIdSchema,
  LicenseConversionTaskStatusSchema,
  RateLimitExceededExceptionSchema,
  ServerInternalExceptionSchema,
  StringSchema,
  UsageOperationSchema,
} from '../../components/schemas'
import { XAmzTargetAwslicensemanagerGetlicenseconversiontaskModel } from './model'

export const xAmzTargetAwslicensemanagerGetlicenseconversiontask = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AuthorizationException: AuthorizationExceptionSchema,
    DateTime: DateTimeSchema,
    GetLicenseConversionTaskRequest: GetLicenseConversionTaskRequestSchema,
    GetLicenseConversionTaskResponse: GetLicenseConversionTaskResponseSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    LicenseConversionContext: LicenseConversionContextSchema,
    LicenseConversionTaskId: LicenseConversionTaskIdSchema,
    LicenseConversionTaskStatus: LicenseConversionTaskStatusSchema,
    RateLimitExceededException: RateLimitExceededExceptionSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    String: StringSchema,
    UsageOperation: UsageOperationSchema,
  })
  .post('/#X-Amz-Target=AWSLicenseManager.GetLicenseConversionTask', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwslicensemanagerGetlicenseconversiontaskModel.GetLicenseConversionTaskHeaders,
    body: 'GetLicenseConversionTaskRequest',
    response: {
      200: 'GetLicenseConversionTaskResponse',
      480: 'InvalidParameterValueException',
      481: 'ServerInternalException',
      482: 'AuthorizationException',
      483: 'AccessDeniedException',
      484: 'RateLimitExceededException',
    },
    detail: {
      tags: [],
      description: 'Gets information about the specified license type conversion task.',
      operationId: 'GetLicenseConversionTask',
    },
  })
