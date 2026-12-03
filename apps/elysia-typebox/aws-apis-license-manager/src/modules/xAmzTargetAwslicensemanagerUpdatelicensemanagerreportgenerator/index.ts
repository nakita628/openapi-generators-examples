import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  ArnListSchema,
  AuthorizationExceptionSchema,
  ClientRequestTokenSchema,
  IntegerSchema,
  InvalidParameterValueExceptionSchema,
  RateLimitExceededExceptionSchema,
  ReportContextSchema,
  ReportFrequencySchema,
  ReportFrequencyTypeSchema,
  ReportGeneratorNameSchema,
  ReportTypeSchema,
  ReportTypeListSchema,
  ResourceLimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServerInternalExceptionSchema,
  StringSchema,
  UpdateLicenseManagerReportGeneratorRequestSchema,
  UpdateLicenseManagerReportGeneratorResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwslicensemanagerUpdatelicensemanagerreportgeneratorModel } from './model'

export const xAmzTargetAwslicensemanagerUpdatelicensemanagerreportgenerator = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    ArnList: ArnListSchema,
    AuthorizationException: AuthorizationExceptionSchema,
    ClientRequestToken: ClientRequestTokenSchema,
    Integer: IntegerSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    RateLimitExceededException: RateLimitExceededExceptionSchema,
    ReportContext: ReportContextSchema,
    ReportFrequency: ReportFrequencySchema,
    ReportFrequencyType: ReportFrequencyTypeSchema,
    ReportGeneratorName: ReportGeneratorNameSchema,
    ReportType: ReportTypeSchema,
    ReportTypeList: ReportTypeListSchema,
    ResourceLimitExceededException: ResourceLimitExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    String: StringSchema,
    UpdateLicenseManagerReportGeneratorRequest: UpdateLicenseManagerReportGeneratorRequestSchema,
    UpdateLicenseManagerReportGeneratorResponse: UpdateLicenseManagerReportGeneratorResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSLicenseManager.UpdateLicenseManagerReportGenerator',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwslicensemanagerUpdatelicensemanagerreportgeneratorModel.UpdateLicenseManagerReportGeneratorHeaders,
      body: 'UpdateLicenseManagerReportGeneratorRequest',
      response: {
        200: 'UpdateLicenseManagerReportGeneratorResponse',
        480: 'ValidationException',
        481: 'InvalidParameterValueException',
        482: 'RateLimitExceededException',
        483: 'ServerInternalException',
        484: 'AuthorizationException',
        485: 'AccessDeniedException',
        486: 'ResourceNotFoundException',
        487: 'ResourceLimitExceededException',
      },
      detail: {
        tags: [],
        description:
          '<p>Updates a report generator.</p> <p>After you make changes to a report generator, it starts generating new reports within 60 minutes of being updated.</p>',
        operationId: 'UpdateLicenseManagerReportGenerator',
      },
    },
  )
