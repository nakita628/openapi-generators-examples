import { Elysia } from 'elysia'
import {
  AttributeNameTypeSchema,
  DeliveryMediumTypeSchema,
  ForbiddenExceptionSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  MFAOptionListTypeSchema,
  MFAOptionTypeSchema,
  NotAuthorizedExceptionSchema,
  PasswordResetRequiredExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SetUserSettingsRequestSchema,
  SetUserSettingsResponseSchema,
  TokenModelTypeSchema,
  UserNotConfirmedExceptionSchema,
  UserNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceSetusersettingsModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceSetusersettings = new Elysia()
  .model({
    AttributeNameType: AttributeNameTypeSchema,
    DeliveryMediumType: DeliveryMediumTypeSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MFAOptionListType: MFAOptionListTypeSchema,
    MFAOptionType: MFAOptionTypeSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    PasswordResetRequiredException: PasswordResetRequiredExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SetUserSettingsRequest: SetUserSettingsRequestSchema,
    SetUserSettingsResponse: SetUserSettingsResponseSchema,
    TokenModelType: TokenModelTypeSchema,
    UserNotConfirmedException: UserNotConfirmedExceptionSchema,
    UserNotFoundException: UserNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserSettings',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceSetusersettingsModel.SetUserSettingsHeaders,
      body: 'SetUserSettingsRequest',
      response: {
        200: 'SetUserSettingsResponse',
        480: 'ResourceNotFoundException',
        481: 'InvalidParameterException',
        482: 'NotAuthorizedException',
        483: 'PasswordResetRequiredException',
        484: 'UserNotFoundException',
        485: 'UserNotConfirmedException',
        486: 'InternalErrorException',
        487: 'ForbiddenException',
      },
      detail: {
        tags: [],
        description:
          '<p> <i>This action is no longer supported.</i> You can use it to configure only SMS MFA. You can\'t use it to configure time-based one-time password (TOTP) software token MFA. To configure either type of MFA, use <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_SetUserMFAPreference.html">SetUserMFAPreference</a> instead.</p> <note> <p>Amazon Cognito doesn\'t evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can\'t use IAM credentials to authorize requests, and you can\'t grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>',
        operationId: 'SetUserSettings',
      },
    },
  )
