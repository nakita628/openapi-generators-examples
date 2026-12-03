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
  InvalidSmsRoleAccessPolicyExceptionSchema,
  InvalidSmsRoleTrustRelationshipExceptionSchema,
  AliasExistsExceptionSchema,
  InvalidEmailRoleAccessPolicyExceptionSchema,
  AdminUpdateUserAttributesResponseSchema,
  AdminUpdateUserAttributesRequestSchema,
} from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceAdminUpdateUserAttributesHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.AdminUpdateUserAttributes',
    describeRoute({
      operationId: 'AdminUpdateUserAttributes',
      description:
        '<note> <p>This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with <a href="https://console.aws.amazon.com/pinpoint/home/">Amazon Pinpoint</a>. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in.</p> <p>If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Service, Amazon Simple Notification Service might place your account in the SMS sandbox. In <i> <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">sandbox mode</a> </i>, you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-sms-settings.html"> SMS message settings for Amazon Cognito user pools</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </note> <p>Updates the specified user\'s attributes, including developer attributes, as an administrator. Works on any user.</p> <p>For custom attributes, you must prepend the <code>custom:</code> prefix to the attribute name.</p> <p>In addition to updating user attributes, this API can also be used to mark phone and email as verified.</p> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminUpdateUserAttributesResponseSchema)),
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
          description: 'InvalidLambdaResponseException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidLambdaResponseExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'AliasExistsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AliasExistsExceptionSchema)),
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
          description: 'NotAuthorizedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotAuthorizedExceptionSchema)),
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
          description: 'InternalErrorException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalErrorExceptionSchema)),
            },
          },
        },
        '490': {
          description: 'InvalidSmsRoleAccessPolicyException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidSmsRoleAccessPolicyExceptionSchema),
              ),
            },
          },
        },
        '491': {
          description: 'InvalidEmailRoleAccessPolicyException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidEmailRoleAccessPolicyExceptionSchema),
              ),
            },
          },
        },
        '492': {
          description: 'InvalidSmsRoleTrustRelationshipException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidSmsRoleTrustRelationshipExceptionSchema),
              ),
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
            'AWSCognitoIdentityProviderService.AdminUpdateUserAttributes',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AdminUpdateUserAttributesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
