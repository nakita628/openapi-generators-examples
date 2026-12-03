import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  AuthorizationExceptionSchema,
  EntitlementDataUnitSchema,
  EntitlementUsageSchema,
  EntitlementUsageListSchema,
  GetLicenseUsageRequestSchema,
  GetLicenseUsageResponseSchema,
  InvalidParameterValueExceptionSchema,
  LicenseUsageSchema,
  RateLimitExceededExceptionSchema,
  ServerInternalExceptionSchema,
  StringSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwslicensemanagerGetlicenseusageModel } from './model'

export const xAmzTargetAwslicensemanagerGetlicenseusage = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    AuthorizationException: AuthorizationExceptionSchema,
    EntitlementDataUnit: EntitlementDataUnitSchema,
    EntitlementUsage: EntitlementUsageSchema,
    EntitlementUsageList: EntitlementUsageListSchema,
    GetLicenseUsageRequest: GetLicenseUsageRequestSchema,
    GetLicenseUsageResponse: GetLicenseUsageResponseSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    LicenseUsage: LicenseUsageSchema,
    RateLimitExceededException: RateLimitExceededExceptionSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    String: StringSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSLicenseManager.GetLicenseUsage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwslicensemanagerGetlicenseusageModel.GetLicenseUsageHeaders,
    body: 'GetLicenseUsageRequest',
    response: {
      200: 'GetLicenseUsageResponse',
      480: 'ValidationException',
      481: 'InvalidParameterValueException',
      482: 'AuthorizationException',
      483: 'AccessDeniedException',
      484: 'RateLimitExceededException',
      485: 'ServerInternalException',
    },
    detail: {
      tags: [],
      description: 'Gets detailed information about the usage of the specified license.',
      operationId: 'GetLicenseUsage',
    },
  })
