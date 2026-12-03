import { Elysia } from 'elysia'
import {
  ForbiddenExceptionSchema,
  GlobalSignOutRequestSchema,
  GlobalSignOutResponseSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NotAuthorizedExceptionSchema,
  PasswordResetRequiredExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TokenModelTypeSchema,
  TooManyRequestsExceptionSchema,
  UserNotConfirmedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceGlobalsignoutModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceGlobalsignout = new Elysia()
  .model({
    ForbiddenException: ForbiddenExceptionSchema,
    GlobalSignOutRequest: GlobalSignOutRequestSchema,
    GlobalSignOutResponse: GlobalSignOutResponseSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    PasswordResetRequiredException: PasswordResetRequiredExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TokenModelType: TokenModelTypeSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserNotConfirmedException: UserNotConfirmedExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.GlobalSignOut',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers: XAmzTargetAwscognitoidentityproviderserviceGlobalsignoutModel.GlobalSignOutHeaders,
      body: 'GlobalSignOutRequest',
      response: {
        200: 'GlobalSignOutResponse',
        480: 'ResourceNotFoundException',
        481: 'InvalidParameterException',
        482: 'NotAuthorizedException',
        483: 'TooManyRequestsException',
        484: 'PasswordResetRequiredException',
        485: 'UserNotConfirmedException',
        486: 'InternalErrorException',
        487: 'ForbiddenException',
      },
      detail: {
        tags: [],
        description:
          "<p>Signs out a user from all devices. <code>GlobalSignOut</code> invalidates all identity, access and refresh tokens that Amazon Cognito has issued to a user. A user can still use a hosted UI cookie to retrieve new tokens for the duration of the 1-hour cookie validity period.</p> <p>Your app isn't aware that a user's access token is revoked unless it attempts to authorize a user pools API request with an access token that contains the scope <code>aws.cognito.signin.user.admin</code>. Your app might otherwise accept access tokens until they expire.</p> <note> <p>Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html\">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>",
        operationId: 'GlobalSignOut',
      },
    },
  )
