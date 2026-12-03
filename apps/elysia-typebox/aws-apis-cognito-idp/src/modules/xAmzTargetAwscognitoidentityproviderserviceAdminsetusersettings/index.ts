import { Elysia } from 'elysia'
import {
  AdminSetUserSettingsRequestSchema,
  AdminSetUserSettingsResponseSchema,
  AttributeNameTypeSchema,
  DeliveryMediumTypeSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  MFAOptionListTypeSchema,
  MFAOptionTypeSchema,
  NotAuthorizedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UserNotFoundExceptionSchema,
  UserPoolIdTypeSchema,
  UsernameTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceAdminsetusersettingsModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceAdminsetusersettings = new Elysia()
  .model({
    AdminSetUserSettingsRequest: AdminSetUserSettingsRequestSchema,
    AdminSetUserSettingsResponse: AdminSetUserSettingsResponseSchema,
    AttributeNameType: AttributeNameTypeSchema,
    DeliveryMediumType: DeliveryMediumTypeSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MFAOptionListType: MFAOptionListTypeSchema,
    MFAOptionType: MFAOptionTypeSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UserNotFoundException: UserNotFoundExceptionSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
    UsernameType: UsernameTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminSetUserSettings',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceAdminsetusersettingsModel.AdminSetUserSettingsHeaders,
      body: 'AdminSetUserSettingsRequest',
      response: {
        200: 'AdminSetUserSettingsResponse',
        480: 'ResourceNotFoundException',
        481: 'InvalidParameterException',
        482: 'NotAuthorizedException',
        483: 'UserNotFoundException',
        484: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          '<p> <i>This action is no longer supported.</i> You can use it to configure only SMS MFA. You can\'t use it to configure time-based one-time password (TOTP) software token MFA. To configure either type of MFA, use <a href="https://docs.aws.amazon.com/cognito-user-identity-pools/latest/APIReference/API_AdminSetUserMFAPreference.html">AdminSetUserMFAPreference</a> instead.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
        operationId: 'AdminSetUserSettings',
      },
    },
  )
