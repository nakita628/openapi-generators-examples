import { Elysia } from 'elysia'
import {
  ChangePasswordRequestSchema,
  ChangePasswordResponseSchema,
  ForbiddenExceptionSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidPasswordExceptionSchema,
  LimitExceededExceptionSchema,
  NotAuthorizedExceptionSchema,
  PasswordResetRequiredExceptionSchema,
  PasswordTypeSchema,
  ResourceNotFoundExceptionSchema,
  TokenModelTypeSchema,
  TooManyRequestsExceptionSchema,
  UserNotConfirmedExceptionSchema,
  UserNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceChangepasswordModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceChangepassword = new Elysia()
  .model({
    ChangePasswordRequest: ChangePasswordRequestSchema,
    ChangePasswordResponse: ChangePasswordResponseSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidPasswordException: InvalidPasswordExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    PasswordResetRequiredException: PasswordResetRequiredExceptionSchema,
    PasswordType: PasswordTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TokenModelType: TokenModelTypeSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserNotConfirmedException: UserNotConfirmedExceptionSchema,
    UserNotFoundException: UserNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ChangePassword',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers: XAmzTargetAwscognitoidentityproviderserviceChangepasswordModel.ChangePasswordHeaders,
      body: 'ChangePasswordRequest',
      response: {
        200: 'ChangePasswordResponse',
        480: 'ResourceNotFoundException',
        481: 'InvalidParameterException',
        482: 'InvalidPasswordException',
        483: 'NotAuthorizedException',
        484: 'TooManyRequestsException',
        485: 'LimitExceededException',
        486: 'PasswordResetRequiredException',
        487: 'UserNotFoundException',
        488: 'UserNotConfirmedException',
        489: 'InternalErrorException',
        490: 'ForbiddenException',
      },
      detail: {
        tags: [],
        description:
          "<p>Changes the password for a specified user in a user pool.</p> <note> <p>Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html\">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>",
        operationId: 'ChangePassword',
      },
    },
  )
