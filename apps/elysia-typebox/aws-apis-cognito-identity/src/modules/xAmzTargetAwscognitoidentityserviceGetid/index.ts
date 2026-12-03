import { Elysia } from 'elysia'
import {
  AccountIdSchema,
  ExternalServiceExceptionSchema,
  GetIdInputSchema,
  GetIdResponseSchema,
  IdentityIdSchema,
  IdentityPoolIdSchema,
  IdentityProviderTokenSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  LimitExceededExceptionSchema,
  LoginsMapSchema,
  NotAuthorizedExceptionSchema,
  ResourceConflictExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityserviceGetidModel } from './model'

export const xAmzTargetAwscognitoidentityserviceGetid = new Elysia()
  .model({
    AccountId: AccountIdSchema,
    ExternalServiceException: ExternalServiceExceptionSchema,
    GetIdInput: GetIdInputSchema,
    GetIdResponse: GetIdResponseSchema,
    IdentityId: IdentityIdSchema,
    IdentityPoolId: IdentityPoolIdSchema,
    IdentityProviderToken: IdentityProviderTokenSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    LoginsMap: LoginsMapSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceConflictException: ResourceConflictExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSCognitoIdentityService.GetId', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwscognitoidentityserviceGetidModel.GetIdHeaders,
    body: 'GetIdInput',
    response: {
      200: 'GetIdResponse',
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'NotAuthorizedException',
      483: 'ResourceConflictException',
      484: 'TooManyRequestsException',
      485: 'InternalErrorException',
      486: 'LimitExceededException',
      487: 'ExternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Generates (or retrieves) a Cognito ID. Supplying multiple logins will create an implicit linked account.</p> <p>This is a public API. You do not need any credentials to call this API.</p>',
      operationId: 'GetId',
    },
  })
