import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AuthorizationExceptionSchema,
  BooleanSchema,
  ExtendLicenseConsumptionRequestSchema,
  ExtendLicenseConsumptionResponseSchema,
  ISO8601DateTimeSchema,
  InvalidParameterValueExceptionSchema,
  RateLimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServerInternalExceptionSchema,
  StringSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwslicensemanagerExtendlicenseconsumptionModel } from './model'

export const xAmzTargetAwslicensemanagerExtendlicenseconsumption = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AuthorizationException: AuthorizationExceptionSchema,
    Boolean: BooleanSchema,
    ExtendLicenseConsumptionRequest: ExtendLicenseConsumptionRequestSchema,
    ExtendLicenseConsumptionResponse: ExtendLicenseConsumptionResponseSchema,
    ISO8601DateTime: ISO8601DateTimeSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    RateLimitExceededException: RateLimitExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    String: StringSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSLicenseManager.ExtendLicenseConsumption', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwslicensemanagerExtendlicenseconsumptionModel.ExtendLicenseConsumptionHeaders,
    body: 'ExtendLicenseConsumptionRequest',
    response: {
      200: 'ExtendLicenseConsumptionResponse',
      480: 'ValidationException',
      481: 'InvalidParameterValueException',
      482: 'AuthorizationException',
      483: 'AccessDeniedException',
      484: 'RateLimitExceededException',
      485: 'ServerInternalException',
      486: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Extends the expiration date for license consumption.',
      operationId: 'ExtendLicenseConsumption',
    },
  })
