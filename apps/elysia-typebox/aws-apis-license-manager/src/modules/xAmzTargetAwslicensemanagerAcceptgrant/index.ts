import { Elysia } from 'elysia'
import {
  AcceptGrantRequestSchema,
  AcceptGrantResponseSchema,
  AccessDeniedExceptionSchema,
  ArnSchema,
  AuthorizationExceptionSchema,
  GrantStatusSchema,
  InvalidParameterValueExceptionSchema,
  RateLimitExceededExceptionSchema,
  ResourceLimitExceededExceptionSchema,
  ServerInternalExceptionSchema,
  StringSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwslicensemanagerAcceptgrantModel } from './model'

export const xAmzTargetAwslicensemanagerAcceptgrant = new Elysia()
  .model({
    AcceptGrantRequest: AcceptGrantRequestSchema,
    AcceptGrantResponse: AcceptGrantResponseSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    AuthorizationException: AuthorizationExceptionSchema,
    GrantStatus: GrantStatusSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    RateLimitExceededException: RateLimitExceededExceptionSchema,
    ResourceLimitExceededException: ResourceLimitExceededExceptionSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    String: StringSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSLicenseManager.AcceptGrant', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwslicensemanagerAcceptgrantModel.AcceptGrantHeaders,
    body: 'AcceptGrantRequest',
    response: {
      200: 'AcceptGrantResponse',
      480: 'ValidationException',
      481: 'InvalidParameterValueException',
      482: 'AuthorizationException',
      483: 'AccessDeniedException',
      484: 'RateLimitExceededException',
      485: 'ResourceLimitExceededException',
      486: 'ServerInternalException',
    },
    detail: { tags: [], description: 'Accepts the specified grant.', operationId: 'AcceptGrant' },
  })
