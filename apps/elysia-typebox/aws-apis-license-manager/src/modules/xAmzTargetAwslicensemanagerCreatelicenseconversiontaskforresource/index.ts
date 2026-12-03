import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  AuthorizationExceptionSchema,
  CreateLicenseConversionTaskForResourceRequestSchema,
  CreateLicenseConversionTaskForResourceResponseSchema,
  InvalidParameterValueExceptionSchema,
  LicenseConversionContextSchema,
  LicenseConversionTaskIdSchema,
  RateLimitExceededExceptionSchema,
  ServerInternalExceptionSchema,
  UsageOperationSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwslicensemanagerCreatelicenseconversiontaskforresourceModel } from './model'

export const xAmzTargetAwslicensemanagerCreatelicenseconversiontaskforresource = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    AuthorizationException: AuthorizationExceptionSchema,
    CreateLicenseConversionTaskForResourceRequest:
      CreateLicenseConversionTaskForResourceRequestSchema,
    CreateLicenseConversionTaskForResourceResponse:
      CreateLicenseConversionTaskForResourceResponseSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    LicenseConversionContext: LicenseConversionContextSchema,
    LicenseConversionTaskId: LicenseConversionTaskIdSchema,
    RateLimitExceededException: RateLimitExceededExceptionSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    UsageOperation: UsageOperationSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSLicenseManager.CreateLicenseConversionTaskForResource',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwslicensemanagerCreatelicenseconversiontaskforresourceModel.CreateLicenseConversionTaskForResourceHeaders,
      body: 'CreateLicenseConversionTaskForResourceRequest',
      response: {
        200: 'CreateLicenseConversionTaskForResourceResponse',
        480: 'InvalidParameterValueException',
        481: 'ValidationException',
        482: 'ServerInternalException',
        483: 'AuthorizationException',
        484: 'AccessDeniedException',
        485: 'RateLimitExceededException',
      },
      detail: {
        tags: [],
        description: 'Creates a new license conversion task.',
        operationId: 'CreateLicenseConversionTaskForResource',
      },
    },
  )
