import { Elysia } from 'elysia'
import {
  ExternalServiceExceptionSchema,
  GetOpenIdTokenInputSchema,
  GetOpenIdTokenResponseSchema,
  IdentityIdSchema,
  IdentityProviderTokenSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  LoginsMapSchema,
  NotAuthorizedExceptionSchema,
  OIDCTokenSchema,
  ResourceConflictExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityserviceGetopenidtokenModel } from './model'

export const xAmzTargetAwscognitoidentityserviceGetopenidtoken = new Elysia()
  .model({
    ExternalServiceException: ExternalServiceExceptionSchema,
    GetOpenIdTokenInput: GetOpenIdTokenInputSchema,
    GetOpenIdTokenResponse: GetOpenIdTokenResponseSchema,
    IdentityId: IdentityIdSchema,
    IdentityProviderToken: IdentityProviderTokenSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LoginsMap: LoginsMapSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    OIDCToken: OIDCTokenSchema,
    ResourceConflictException: ResourceConflictExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdToken', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwscognitoidentityserviceGetopenidtokenModel.GetOpenIdTokenHeaders,
    body: 'GetOpenIdTokenInput',
    response: {
      200: 'GetOpenIdTokenResponse',
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'NotAuthorizedException',
      483: 'ResourceConflictException',
      484: 'TooManyRequestsException',
      485: 'InternalErrorException',
      486: 'ExternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets an OpenID token, using a known Cognito ID. This known Cognito ID is returned by <a>GetId</a>. You can optionally add additional logins for the identity. Supplying multiple logins creates an implicit link.</p> <p>The OpenID token is valid for 10 minutes.</p> <p>This is a public API. You do not need any credentials to call this API.</p>',
      operationId: 'GetOpenIdToken',
    },
  })
