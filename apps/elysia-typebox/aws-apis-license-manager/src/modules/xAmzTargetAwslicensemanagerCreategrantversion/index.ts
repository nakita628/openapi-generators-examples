import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ActivationOverrideBehaviorSchema,
  AllowedOperationSchema,
  AllowedOperationListSchema,
  ArnSchema,
  AuthorizationExceptionSchema,
  ClientTokenSchema,
  CreateGrantVersionRequestSchema,
  CreateGrantVersionResponseSchema,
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
import { XAmzTargetAwslicensemanagerCreategrantversionModel } from './model'

export const xAmzTargetAwslicensemanagerCreategrantversion = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ActivationOverrideBehavior: ActivationOverrideBehaviorSchema,
    AllowedOperation: AllowedOperationSchema,
    AllowedOperationList: AllowedOperationListSchema,
    Arn: ArnSchema,
    AuthorizationException: AuthorizationExceptionSchema,
    ClientToken: ClientTokenSchema,
    CreateGrantVersionRequest: CreateGrantVersionRequestSchema,
    CreateGrantVersionResponse: CreateGrantVersionResponseSchema,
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
  .post('/#X-Amz-Target=AWSLicenseManager.CreateGrantVersion', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwslicensemanagerCreategrantversionModel.CreateGrantVersionHeaders,
    body: 'CreateGrantVersionRequest',
    response: {
      200: 'CreateGrantVersionResponse',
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
      description:
        'Creates a new version of the specified grant. For more information, see <a href="https://docs.aws.amazon.com/license-manager/latest/userguide/granted-licenses.html">Granted licenses in License Manager</a> in the <i>License Manager User Guide</i>.',
      operationId: 'CreateGrantVersion',
    },
  })
