import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AllowedOperationSchema,
  AllowedOperationListSchema,
  ArnSchema,
  AuthorizationExceptionSchema,
  ClientTokenSchema,
  CreateGrantRequestSchema,
  CreateGrantResponseSchema,
  GrantStatusSchema,
  InvalidParameterValueExceptionSchema,
  PrincipalArnListSchema,
  RateLimitExceededExceptionSchema,
  ResourceLimitExceededExceptionSchema,
  ServerInternalExceptionSchema,
  StringSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwslicensemanagerCreategrantModel } from './model'

export const xAmzTargetAwslicensemanagerCreategrant = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AllowedOperation: AllowedOperationSchema,
    AllowedOperationList: AllowedOperationListSchema,
    Arn: ArnSchema,
    AuthorizationException: AuthorizationExceptionSchema,
    ClientToken: ClientTokenSchema,
    CreateGrantRequest: CreateGrantRequestSchema,
    CreateGrantResponse: CreateGrantResponseSchema,
    GrantStatus: GrantStatusSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    PrincipalArnList: PrincipalArnListSchema,
    RateLimitExceededException: RateLimitExceededExceptionSchema,
    ResourceLimitExceededException: ResourceLimitExceededExceptionSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    String: StringSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSLicenseManager.CreateGrant', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwslicensemanagerCreategrantModel.CreateGrantHeaders,
    body: 'CreateGrantRequest',
    response: {
      200: 'CreateGrantResponse',
      480: 'ValidationException',
      481: 'InvalidParameterValueException',
      482: 'ResourceLimitExceededException',
      483: 'ServerInternalException',
      484: 'AuthorizationException',
      485: 'RateLimitExceededException',
      486: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Creates a grant for the specified license. A grant shares the use of license entitlements with a specific Amazon Web Services account, an organization, or an organizational unit (OU). For more information, see <a href="https://docs.aws.amazon.com/license-manager/latest/userguide/granted-licenses.html">Granted licenses in License Manager</a> in the <i>License Manager User Guide</i>.',
      operationId: 'CreateGrant',
    },
  })
