import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  TooManyRequestsExceptionSchema,
  NotAuthorizedExceptionSchema,
  InternalErrorExceptionSchema,
  UserNotFoundExceptionSchema,
  UnexpectedLambdaExceptionSchema,
  UserLambdaValidationExceptionSchema,
  InvalidLambdaResponseExceptionSchema,
  LimitExceededExceptionSchema,
  InvalidSmsRoleAccessPolicyExceptionSchema,
  InvalidSmsRoleTrustRelationshipExceptionSchema,
  AdminResetUserPasswordResponseSchema,
  AdminResetUserPasswordRequestSchema,
  InvalidEmailRoleAccessPolicyExceptionSchema,
} from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceAdminResetUserPasswordHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminResetUserPassword',
    describeRoute({
      operationId: 'AdminResetUserPassword',
      description:
        '<p>Resets the specified user\'s password in a user pool as an administrator. Works on any user.</p> <note> <p>This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with <a href="https://console.aws.amazon.com/pinpoint/home/">Amazon Pinpoint</a>. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in.</p> <p>If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Service, Amazon Simple Notification Service might place your account in the SMS sandbox. In <i> <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">sandbox mode</a> </i>, you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-sms-settings.html"> SMS message settings for Amazon Cognito user pools</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </note> <p>Deactivates a user\'s password, requiring them to change it. If a user tries to sign in after the API is called, Amazon Cognito responds with a <code>PasswordResetRequiredException</code> error. Your app must then perform the actions that reset your user\'s password: the forgot-password flow. In addition, if the user pool has phone verification selected and a verified phone number exists for the user, or if email verification is selected and a verified email exists for the user, calling this API will also result in sending a message to the end user with the code to change their password.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminResetUserPasswordResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidParameterException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnexpectedLambdaException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnexpectedLambdaExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'UserLambdaValidationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserLambdaValidationExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'NotAuthorizedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotAuthorizedExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidLambdaResponseException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidLambdaResponseExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'LimitExceededException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'UserNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserNotFoundExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'InvalidSmsRoleAccessPolicyException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidSmsRoleAccessPolicyExceptionSchema),
              ),
            },
          },
        },
        '490': {
          description: 'InvalidEmailRoleAccessPolicyException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidEmailRoleAccessPolicyExceptionSchema),
              ),
            },
          },
        },
        '491': {
          description: 'InvalidSmsRoleTrustRelationshipException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidSmsRoleTrustRelationshipExceptionSchema),
              ),
            },
          },
        },
        '492': {
          description: 'InternalErrorException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalErrorExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          'x-amz-target': Schema.Literal(
            'AWSCognitoIdentityProviderService.AdminResetUserPassword',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AdminResetUserPasswordRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
