import { Elysia } from 'elysia'
import {
  AdminSetUserMFAPreferenceRequestSchema,
  AdminSetUserMFAPreferenceResponseSchema,
  BooleanTypeSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NotAuthorizedExceptionSchema,
  PasswordResetRequiredExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SMSMfaSettingsTypeSchema,
  SoftwareTokenMfaSettingsTypeSchema,
  UserNotConfirmedExceptionSchema,
  UserNotFoundExceptionSchema,
  UserPoolIdTypeSchema,
  UsernameTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceAdminsetusermfapreferenceModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceAdminsetusermfapreference = new Elysia()
  .model({
    AdminSetUserMFAPreferenceRequest: AdminSetUserMFAPreferenceRequestSchema,
    AdminSetUserMFAPreferenceResponse: AdminSetUserMFAPreferenceResponseSchema,
    BooleanType: BooleanTypeSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    PasswordResetRequiredException: PasswordResetRequiredExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SMSMfaSettingsType: SMSMfaSettingsTypeSchema,
    SoftwareTokenMfaSettingsType: SoftwareTokenMfaSettingsTypeSchema,
    UserNotConfirmedException: UserNotConfirmedExceptionSchema,
    UserNotFoundException: UserNotFoundExceptionSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
    UsernameType: UsernameTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserMFAPreference',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceAdminsetusermfapreferenceModel.AdminSetUserMFAPreferenceHeaders,
      body: 'AdminSetUserMFAPreferenceRequest',
      response: {
        200: 'AdminSetUserMFAPreferenceResponse',
        480: 'ResourceNotFoundException',
        481: 'InvalidParameterException',
        482: 'NotAuthorizedException',
        483: 'PasswordResetRequiredException',
        484: 'UserNotFoundException',
        485: 'UserNotConfirmedException',
        486: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          '<p>The user\'s multi-factor authentication (MFA) preference, including which MFA options are activated, and if any are preferred. Only one factor can be set as preferred. The preferred MFA factor will be used to authenticate a user if multiple factors are activated. If multiple options are activated and no preference is set, a challenge to choose an MFA option will be returned during sign-in.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
        operationId: 'AdminSetUserMFAPreference',
      },
    },
  )
