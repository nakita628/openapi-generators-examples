import { Elysia } from 'elysia'
import {
  AliasExistsExceptionSchema,
  AttributeNameTypeSchema,
  CodeMismatchExceptionSchema,
  ConfirmationCodeTypeSchema,
  ExpiredCodeExceptionSchema,
  ForbiddenExceptionSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  LimitExceededExceptionSchema,
  NotAuthorizedExceptionSchema,
  PasswordResetRequiredExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TokenModelTypeSchema,
  TooManyRequestsExceptionSchema,
  UserNotConfirmedExceptionSchema,
  UserNotFoundExceptionSchema,
  VerifyUserAttributeRequestSchema,
  VerifyUserAttributeResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceVerifyuserattributeModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceVerifyuserattribute = new Elysia()
  .model({
    AliasExistsException: AliasExistsExceptionSchema,
    AttributeNameType: AttributeNameTypeSchema,
    CodeMismatchException: CodeMismatchExceptionSchema,
    ConfirmationCodeType: ConfirmationCodeTypeSchema,
    ExpiredCodeException: ExpiredCodeExceptionSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    PasswordResetRequiredException: PasswordResetRequiredExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TokenModelType: TokenModelTypeSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserNotConfirmedException: UserNotConfirmedExceptionSchema,
    UserNotFoundException: UserNotFoundExceptionSchema,
    VerifyUserAttributeRequest: VerifyUserAttributeRequestSchema,
    VerifyUserAttributeResponse: VerifyUserAttributeResponseSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.VerifyUserAttribute',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceVerifyuserattributeModel.VerifyUserAttributeHeaders,
      body: 'VerifyUserAttributeRequest',
      response: {
        200: 'VerifyUserAttributeResponse',
        480: 'ResourceNotFoundException',
        481: 'InvalidParameterException',
        482: 'CodeMismatchException',
        483: 'ExpiredCodeException',
        484: 'NotAuthorizedException',
        485: 'TooManyRequestsException',
        486: 'LimitExceededException',
        487: 'PasswordResetRequiredException',
        488: 'UserNotFoundException',
        489: 'UserNotConfirmedException',
        490: 'InternalErrorException',
        491: 'AliasExistsException',
        492: 'ForbiddenException',
      },
      detail: {
        tags: [],
        description:
          '<p>Verifies the specified user attributes in the user pool.</p> <p> If your user pool requires verification before Amazon Cognito updates the attribute value, VerifyUserAttribute updates the affected attribute to its pending value. For more information, see <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_UserAttributeUpdateSettingsType.html"> UserAttributeUpdateSettingsType</a>. </p> <note> <p>Amazon Cognito doesn\'t evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can\'t use IAM credentials to authorize requests, and you can\'t grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>',
        operationId: 'VerifyUserAttribute',
      },
    },
  )
