import { Elysia } from 'elysia'
import {
  DeveloperUserAlreadyRegisteredExceptionSchema,
  GetOpenIdTokenForDeveloperIdentityInputSchema,
  GetOpenIdTokenForDeveloperIdentityResponseSchema,
  IdentityIdSchema,
  IdentityPoolIdSchema,
  IdentityProviderTokenSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  LoginsMapSchema,
  NotAuthorizedExceptionSchema,
  OIDCTokenSchema,
  PrincipalTagValueSchema,
  PrincipalTagsSchema,
  ResourceConflictExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TokenDurationSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityserviceGetopenidtokenfordeveloperidentityModel } from './model'

export const xAmzTargetAwscognitoidentityserviceGetopenidtokenfordeveloperidentity = new Elysia()
  .model({
    DeveloperUserAlreadyRegisteredException: DeveloperUserAlreadyRegisteredExceptionSchema,
    GetOpenIdTokenForDeveloperIdentityInput: GetOpenIdTokenForDeveloperIdentityInputSchema,
    GetOpenIdTokenForDeveloperIdentityResponse: GetOpenIdTokenForDeveloperIdentityResponseSchema,
    IdentityId: IdentityIdSchema,
    IdentityPoolId: IdentityPoolIdSchema,
    IdentityProviderToken: IdentityProviderTokenSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LoginsMap: LoginsMapSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    OIDCToken: OIDCTokenSchema,
    PrincipalTagValue: PrincipalTagValueSchema,
    PrincipalTags: PrincipalTagsSchema,
    ResourceConflictException: ResourceConflictExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TokenDuration: TokenDurationSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdTokenForDeveloperIdentity',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityserviceGetopenidtokenfordeveloperidentityModel.GetOpenIdTokenForDeveloperIdentityHeaders,
      body: 'GetOpenIdTokenForDeveloperIdentityInput',
      response: {
        200: 'GetOpenIdTokenForDeveloperIdentityResponse',
        480: 'InvalidParameterException',
        481: 'ResourceNotFoundException',
        482: 'NotAuthorizedException',
        483: 'ResourceConflictException',
        484: 'TooManyRequestsException',
        485: 'InternalErrorException',
        486: 'DeveloperUserAlreadyRegisteredException',
      },
      detail: {
        tags: [],
        description:
          '<p>Registers (or retrieves) a Cognito <code>IdentityId</code> and an OpenID Connect token for a user authenticated by your backend authentication process. Supplying multiple logins will create an implicit linked account. You can only specify one developer provider as part of the <code>Logins</code> map, which is linked to the identity pool. The developer provider is the "domain" by which Cognito will refer to your users.</p> <p>You can use <code>GetOpenIdTokenForDeveloperIdentity</code> to create a new identity and to link new logins (that is, user credentials issued by a public provider or developer provider) to an existing identity. When you want to create a new identity, the <code>IdentityId</code> should be null. When you want to associate a new login with an existing authenticated/unauthenticated identity, you can do so by providing the existing <code>IdentityId</code>. This API will create the identity in the specified <code>IdentityPoolId</code>.</p> <p>You must use AWS Developer credentials to call this API.</p>',
        operationId: 'GetOpenIdTokenForDeveloperIdentity',
      },
    },
  )
