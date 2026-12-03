import { Elysia } from 'elysia'
import {
  AdminResetUserPasswordRequestSchema,
  AdminResetUserPasswordResponseSchema,
  ClientMetadataTypeSchema,
  InternalErrorExceptionSchema,
  InvalidEmailRoleAccessPolicyExceptionSchema,
  InvalidLambdaResponseExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidSmsRoleAccessPolicyExceptionSchema,
  InvalidSmsRoleTrustRelationshipExceptionSchema,
  LimitExceededExceptionSchema,
  NotAuthorizedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StringTypeSchema,
  TooManyRequestsExceptionSchema,
  UnexpectedLambdaExceptionSchema,
  UserLambdaValidationExceptionSchema,
  UserNotFoundExceptionSchema,
  UserPoolIdTypeSchema,
  UsernameTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwscognitoidentityproviderserviceAdminresetuserpasswordModel } from './model'

export const xAmzTargetAwscognitoidentityproviderserviceAdminresetuserpassword = new Elysia()
  .model({
    AdminResetUserPasswordRequest: AdminResetUserPasswordRequestSchema,
    AdminResetUserPasswordResponse: AdminResetUserPasswordResponseSchema,
    ClientMetadataType: ClientMetadataTypeSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidEmailRoleAccessPolicyException: InvalidEmailRoleAccessPolicyExceptionSchema,
    InvalidLambdaResponseException: InvalidLambdaResponseExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidSmsRoleAccessPolicyException: InvalidSmsRoleAccessPolicyExceptionSchema,
    InvalidSmsRoleTrustRelationshipException: InvalidSmsRoleTrustRelationshipExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StringType: StringTypeSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnexpectedLambdaException: UnexpectedLambdaExceptionSchema,
    UserLambdaValidationException: UserLambdaValidationExceptionSchema,
    UserNotFoundException: UserNotFoundExceptionSchema,
    UserPoolIdType: UserPoolIdTypeSchema,
    UsernameType: UsernameTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminResetUserPassword',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwscognitoidentityproviderserviceAdminresetuserpasswordModel.AdminResetUserPasswordHeaders,
      body: 'AdminResetUserPasswordRequest',
      response: {
        200: 'AdminResetUserPasswordResponse',
        480: 'ResourceNotFoundException',
        481: 'InvalidParameterException',
        482: 'UnexpectedLambdaException',
        483: 'UserLambdaValidationException',
        484: 'NotAuthorizedException',
        485: 'InvalidLambdaResponseException',
        486: 'TooManyRequestsException',
        487: 'LimitExceededException',
        488: 'UserNotFoundException',
        489: 'InvalidSmsRoleAccessPolicyException',
        490: 'InvalidEmailRoleAccessPolicyException',
        491: 'InvalidSmsRoleTrustRelationshipException',
        492: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          '<p>Resets the specified user\'s password in a user pool as an administrator. Works on any user.</p> <note> <p>This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with <a href="https://console.aws.amazon.com/pinpoint/home/">Amazon Pinpoint</a>. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in.</p> <p>If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Service, Amazon Simple Notification Service might place your account in the SMS sandbox. In <i> <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">sandbox mode</a> </i>, you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-sms-settings.html"> SMS message settings for Amazon Cognito user pools</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </note> <p>Deactivates a user\'s password, requiring them to change it. If a user tries to sign in after the API is called, Amazon Cognito responds with a <code>PasswordResetRequiredException</code> error. Your app must then perform the actions that reset your user\'s password: the forgot-password flow. In addition, if the user pool has phone verification selected and a verified phone number exists for the user, or if email verification is selected and a verified email exists for the user, calling this API will also result in sending a message to the end user with the code to change their password.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
        operationId: 'AdminResetUserPassword',
      },
    },
  )
