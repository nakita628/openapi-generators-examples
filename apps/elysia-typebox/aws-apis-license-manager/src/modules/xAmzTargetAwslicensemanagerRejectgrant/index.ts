import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  AuthorizationExceptionSchema,
  GrantStatusSchema,
  InvalidParameterValueExceptionSchema,
  RateLimitExceededExceptionSchema,
  RejectGrantRequestSchema,
  RejectGrantResponseSchema,
  ResourceLimitExceededExceptionSchema,
  ServerInternalExceptionSchema,
  StringSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwslicensemanagerRejectgrantModel } from './model'

export const xAmzTargetAwslicensemanagerRejectgrant = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    AuthorizationException: AuthorizationExceptionSchema,
    GrantStatus: GrantStatusSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    RateLimitExceededException: RateLimitExceededExceptionSchema,
    RejectGrantRequest: RejectGrantRequestSchema,
    RejectGrantResponse: RejectGrantResponseSchema,
    ResourceLimitExceededException: ResourceLimitExceededExceptionSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    String: StringSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSLicenseManager.RejectGrant', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwslicensemanagerRejectgrantModel.RejectGrantHeaders,
    body: 'RejectGrantRequest',
    response: {
      200: 'RejectGrantResponse',
      480: 'ValidationException',
      481: 'InvalidParameterValueException',
      482: 'AuthorizationException',
      483: 'AccessDeniedException',
      484: 'RateLimitExceededException',
      485: 'ResourceLimitExceededException',
      486: 'ServerInternalException',
    },
    detail: { tags: [], description: 'Rejects the specified grant.', operationId: 'RejectGrant' },
  })
