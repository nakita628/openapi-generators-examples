import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  AuthorizationExceptionSchema,
  DeleteGrantRequestSchema,
  DeleteGrantResponseSchema,
  GrantStatusSchema,
  InvalidParameterValueExceptionSchema,
  RateLimitExceededExceptionSchema,
  ResourceLimitExceededExceptionSchema,
  ServerInternalExceptionSchema,
  StatusReasonMessageSchema,
  StringSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwslicensemanagerDeletegrantModel } from './model'

export const xAmzTargetAwslicensemanagerDeletegrant = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    AuthorizationException: AuthorizationExceptionSchema,
    DeleteGrantRequest: DeleteGrantRequestSchema,
    DeleteGrantResponse: DeleteGrantResponseSchema,
    GrantStatus: GrantStatusSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    RateLimitExceededException: RateLimitExceededExceptionSchema,
    ResourceLimitExceededException: ResourceLimitExceededExceptionSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    StatusReasonMessage: StatusReasonMessageSchema,
    String: StringSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSLicenseManager.DeleteGrant', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwslicensemanagerDeletegrantModel.DeleteGrantHeaders,
    body: 'DeleteGrantRequest',
    response: {
      200: 'DeleteGrantResponse',
      480: 'ValidationException',
      481: 'InvalidParameterValueException',
      482: 'AuthorizationException',
      483: 'AccessDeniedException',
      484: 'RateLimitExceededException',
      485: 'ResourceLimitExceededException',
      486: 'ServerInternalException',
    },
    detail: { tags: [], description: 'Deletes the specified grant.', operationId: 'DeleteGrant' },
  })
