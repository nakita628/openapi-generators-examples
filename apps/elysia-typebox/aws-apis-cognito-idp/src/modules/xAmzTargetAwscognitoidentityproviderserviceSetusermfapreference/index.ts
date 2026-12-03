import { Elysia } from 'elysia'
import {
  BooleanTypeSchema,
  ForbiddenExceptionSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NotAuthorizedExceptionSchema,
  PasswordResetRequiredExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SMSMfaSettingsTypeSchema,
  SetUserMFAPreferenceRequestSchema,
  SetUserMFAPreferenceResponseSchema,
  SoftwareTokenMfaSettingsTypeSchema,
  TokenModelTypeSchema,
  UserNotConfirmedExceptionSchema,
  UserNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceSetusermfapreferenceModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceSetusermfapreference = new Elysia()
  .model({
    BooleanType: BooleanTypeSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    PasswordResetRequiredException: PasswordResetRequiredExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SMSMfaSettingsType: SMSMfaSettingsTypeSchema,
    SetUserMFAPreferenceRequest: SetUserMFAPreferenceRequestSchema,
    SetUserMFAPreferenceResponse: SetUserMFAPreferenceResponseSchema,
    SoftwareTokenMfaSettingsType: SoftwareTokenMfaSettingsTypeSchema,
    TokenModelType: TokenModelTypeSchema,
    UserNotConfirmedException: UserNotConfirmedExceptionSchema,
    UserNotFoundException: UserNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserMFAPreference',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceSetusermfapreferenceModel.SetUserMFAPreferenceHeaders,
      body: 'SetUserMFAPreferenceRequest',
      response: {
        200: 'SetUserMFAPreferenceResponse',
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
          "<p>Set the user's multi-factor authentication (MFA) method preference, including which MFA factors are activated and if any are preferred. Only one factor can be set as preferred. The preferred MFA factor will be used to authenticate a user if multiple factors are activated. If multiple options are activated and no preference is set, a challenge to choose an MFA option will be returned during sign-in. If an MFA type is activated for a user, the user will be prompted for MFA during all sign-in attempts unless device tracking is turned on and the device has been trusted. If you want MFA to be applied selectively based on the assessed risk level of sign-in attempts, deactivate MFA for users and turn on Adaptive Authentication for the user pool.</p> <note> <p>Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html\">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>",
        operationId: 'SetUserMFAPreference',
      },
    },
  )
