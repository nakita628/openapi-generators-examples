import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AuthorizationExceptionSchema,
  CheckInLicenseRequestSchema,
  CheckInLicenseResponseSchema,
  ConflictExceptionSchema,
  InvalidParameterValueExceptionSchema,
  RateLimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServerInternalExceptionSchema,
  StringSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwslicensemanagerCheckinlicenseModel } from './model'

export const xAmzTargetAwslicensemanagerCheckinlicense = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AuthorizationException: AuthorizationExceptionSchema,
    CheckInLicenseRequest: CheckInLicenseRequestSchema,
    CheckInLicenseResponse: CheckInLicenseResponseSchema,
    ConflictException: ConflictExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    RateLimitExceededException: RateLimitExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    String: StringSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSLicenseManager.CheckInLicense', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwslicensemanagerCheckinlicenseModel.CheckInLicenseHeaders,
    body: 'CheckInLicenseRequest',
    response: {
      200: 'CheckInLicenseResponse',
      480: 'ValidationException',
      481: 'InvalidParameterValueException',
      482: 'ResourceNotFoundException',
      483: 'ConflictException',
      484: 'AuthorizationException',
      485: 'AccessDeniedException',
      486: 'RateLimitExceededException',
      487: 'ServerInternalException',
    },
    detail: {
      tags: [],
      description:
        'Checks in the specified license. Check in a license when it is no longer in use.',
      operationId: 'CheckInLicense',
    },
  })
