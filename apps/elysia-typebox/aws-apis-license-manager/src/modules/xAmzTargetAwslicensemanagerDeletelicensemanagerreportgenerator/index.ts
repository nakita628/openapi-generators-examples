import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AuthorizationExceptionSchema,
  DeleteLicenseManagerReportGeneratorRequestSchema,
  DeleteLicenseManagerReportGeneratorResponseSchema,
  InvalidParameterValueExceptionSchema,
  RateLimitExceededExceptionSchema,
  ResourceLimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServerInternalExceptionSchema,
  StringSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwslicensemanagerDeletelicensemanagerreportgeneratorModel } from './model'

export const xAmzTargetAwslicensemanagerDeletelicensemanagerreportgenerator = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AuthorizationException: AuthorizationExceptionSchema,
    DeleteLicenseManagerReportGeneratorRequest: DeleteLicenseManagerReportGeneratorRequestSchema,
    DeleteLicenseManagerReportGeneratorResponse: DeleteLicenseManagerReportGeneratorResponseSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    RateLimitExceededException: RateLimitExceededExceptionSchema,
    ResourceLimitExceededException: ResourceLimitExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    String: StringSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSLicenseManager.DeleteLicenseManagerReportGenerator',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwslicensemanagerDeletelicensemanagerreportgeneratorModel.DeleteLicenseManagerReportGeneratorHeaders,
      body: 'DeleteLicenseManagerReportGeneratorRequest',
      response: {
        200: 'DeleteLicenseManagerReportGeneratorResponse',
        480: 'ValidationException',
        481: 'InvalidParameterValueException',
        482: 'ResourceLimitExceededException',
        483: 'ServerInternalException',
        484: 'AuthorizationException',
        485: 'RateLimitExceededException',
        486: 'AccessDeniedException',
        487: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description:
          '<p>Deletes the specified report generator.</p> <p>This action deletes the report generator, which stops it from generating future reports. The action cannot be reversed. It has no effect on the previous reports from this generator.</p>',
        operationId: 'DeleteLicenseManagerReportGenerator',
      },
    },
  )
