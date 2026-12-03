import { Elysia } from 'elysia'
import {
  ArnTypeSchema,
  BooleanTypeSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidSmsRoleAccessPolicyExceptionSchema,
  InvalidSmsRoleTrustRelationshipExceptionSchema,
  NotAuthorizedExceptionSchema,
  RegionCodeTypeSchema,
  ResourceNotFoundExceptionSchema,
  SetUserPoolMfaConfigRequestSchema,
  SetUserPoolMfaConfigResponseSchema,
  SmsConfigurationTypeSchema,
  SmsMfaConfigTypeSchema,
  SmsVerificationMessageTypeSchema,
  SoftwareTokenMfaConfigTypeSchema,
  StringTypeSchema,
  TooManyRequestsExceptionSchema,
  UserPoolIdTypeSchema,
  UserPoolMfaTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceSetuserpoolmfaconfigModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceSetuserpoolmfaconfig = new Elysia()
  .model({
    ArnType: ArnTypeSchema,
    BooleanType: BooleanTypeSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidSmsRoleAccessPolicyException: InvalidSmsRoleAccessPolicyExceptionSchema,
    InvalidSmsRoleTrustRelationshipException: InvalidSmsRoleTrustRelationshipExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    RegionCodeType: RegionCodeTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SetUserPoolMfaConfigRequest: SetUserPoolMfaConfigRequestSchema,
    SetUserPoolMfaConfigResponse: SetUserPoolMfaConfigResponseSchema,
    SmsConfigurationType: SmsConfigurationTypeSchema,
    SmsMfaConfigType: SmsMfaConfigTypeSchema,
    SmsVerificationMessageType: SmsVerificationMessageTypeSchema,
    SoftwareTokenMfaConfigType: SoftwareTokenMfaConfigTypeSchema,
    StringType: StringTypeSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
    UserPoolMfaType: UserPoolMfaTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.SetUserPoolMfaConfig',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceSetuserpoolmfaconfigModel.SetUserPoolMfaConfigHeaders,
      body: 'SetUserPoolMfaConfigRequest',
      response: {
        200: 'SetUserPoolMfaConfigResponse',
        480: 'InvalidParameterException',
        481: 'TooManyRequestsException',
        482: 'ResourceNotFoundException',
        483: 'InvalidSmsRoleAccessPolicyException',
        484: 'InvalidSmsRoleTrustRelationshipException',
        485: 'NotAuthorizedException',
        486: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          '<p>Sets the user pool multi-factor authentication (MFA) configuration.</p> <note> <p>This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with <a href="https://console.aws.amazon.com/pinpoint/home/">Amazon Pinpoint</a>. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in.</p> <p>If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Service, Amazon Simple Notification Service might place your account in the SMS sandbox. In <i> <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">sandbox mode</a> </i>, you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-sms-settings.html"> SMS message settings for Amazon Cognito user pools</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </note>',
        operationId: 'SetUserPoolMfaConfig',
      },
    },
  )
