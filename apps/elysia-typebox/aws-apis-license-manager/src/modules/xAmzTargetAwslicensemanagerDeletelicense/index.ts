import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  AuthorizationExceptionSchema,
  ConflictExceptionSchema,
  DeleteLicenseRequestSchema,
  DeleteLicenseResponseSchema,
  ISO8601DateTimeSchema,
  InvalidParameterValueExceptionSchema,
  LicenseDeletionStatusSchema,
  RateLimitExceededExceptionSchema,
  RedirectExceptionSchema,
  ServerInternalExceptionSchema,
  StringSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwslicensemanagerDeletelicenseModel } from './model'

export const xAmzTargetAwslicensemanagerDeletelicense = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    AuthorizationException: AuthorizationExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteLicenseRequest: DeleteLicenseRequestSchema,
    DeleteLicenseResponse: DeleteLicenseResponseSchema,
    ISO8601DateTime: ISO8601DateTimeSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    LicenseDeletionStatus: LicenseDeletionStatusSchema,
    RateLimitExceededException: RateLimitExceededExceptionSchema,
    RedirectException: RedirectExceptionSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    String: StringSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSLicenseManager.DeleteLicense', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwslicensemanagerDeletelicenseModel.DeleteLicenseHeaders,
    body: 'DeleteLicenseRequest',
    response: {
      200: 'DeleteLicenseResponse',
      480: 'ValidationException',
      481: 'InvalidParameterValueException',
      482: 'RedirectException',
      483: 'ConflictException',
      484: 'ServerInternalException',
      485: 'AuthorizationException',
      486: 'AccessDeniedException',
      487: 'RateLimitExceededException',
    },
    detail: {
      tags: [],
      description: 'Deletes the specified license.',
      operationId: 'DeleteLicense',
    },
  })
