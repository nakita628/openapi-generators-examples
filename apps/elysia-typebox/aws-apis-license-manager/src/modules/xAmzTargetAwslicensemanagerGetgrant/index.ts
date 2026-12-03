import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ActivationOverrideBehaviorSchema,
  AllowedOperationSchema,
  AllowedOperationListSchema,
  ArnSchema,
  AuthorizationExceptionSchema,
  GetGrantRequestSchema,
  GetGrantResponseSchema,
  GrantSchema,
  GrantStatusSchema,
  InvalidParameterValueExceptionSchema,
  OptionsSchema,
  RateLimitExceededExceptionSchema,
  ResourceLimitExceededExceptionSchema,
  ServerInternalExceptionSchema,
  StatusReasonMessageSchema,
  StringSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwslicensemanagerGetgrantModel } from './model'

export const xAmzTargetAwslicensemanagerGetgrant = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ActivationOverrideBehavior: ActivationOverrideBehaviorSchema,
    AllowedOperation: AllowedOperationSchema,
    AllowedOperationList: AllowedOperationListSchema,
    Arn: ArnSchema,
    AuthorizationException: AuthorizationExceptionSchema,
    GetGrantRequest: GetGrantRequestSchema,
    GetGrantResponse: GetGrantResponseSchema,
    Grant: GrantSchema,
    GrantStatus: GrantStatusSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    Options: OptionsSchema,
    RateLimitExceededException: RateLimitExceededExceptionSchema,
    ResourceLimitExceededException: ResourceLimitExceededExceptionSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    StatusReasonMessage: StatusReasonMessageSchema,
    String: StringSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSLicenseManager.GetGrant', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwslicensemanagerGetgrantModel.GetGrantHeaders,
    body: 'GetGrantRequest',
    response: {
      200: 'GetGrantResponse',
      480: 'ValidationException',
      481: 'InvalidParameterValueException',
      482: 'ResourceLimitExceededException',
      483: 'ServerInternalException',
      484: 'AuthorizationException',
      485: 'AccessDeniedException',
      486: 'RateLimitExceededException',
    },
    detail: {
      tags: [],
      description: 'Gets detailed information about the specified grant.',
      operationId: 'GetGrant',
    },
  })
