import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  TooManyRequestsExceptionSchema,
  NotAuthorizedExceptionSchema,
  InternalErrorExceptionSchema,
  LimitExceededExceptionSchema,
  InvalidSmsRoleAccessPolicyExceptionSchema,
  InvalidSmsRoleTrustRelationshipExceptionSchema,
  InvalidEmailRoleAccessPolicyExceptionSchema,
  CreateUserPoolResponseSchema,
  CreateUserPoolRequestSchema,
  UserPoolTaggingExceptionSchema,
} from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceCreateUserPoolHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.CreateUserPool',
  describeRoute({
    operationId: 'CreateUserPool',
    description:
      '<note> <p>This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with <a href="https://console.aws.amazon.com/pinpoint/home/">Amazon Pinpoint</a>. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in.</p> <p>If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Service, Amazon Simple Notification Service might place your account in the SMS sandbox. In <i> <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">sandbox mode</a> </i>, you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-sms-settings.html"> SMS message settings for Amazon Cognito user pools</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </note> <p>Creates a new Amazon Cognito user pool and sets the password policy for the pool.</p> <important> <p>If you don\'t provide a value for an attribute, Amazon Cognito sets it to its default value.</p> </important> <note> <p>Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.</p> <p class="title"> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html">Signing Amazon Web Services API Requests</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito user pools API and user pool endpoints</a> </p> </li> </ul> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateUserPoolResponseSchema) } },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
      },
      '482': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '483': {
        description: 'InvalidSmsRoleAccessPolicyException',
        content: {
          'application/json': { schema: resolver(InvalidSmsRoleAccessPolicyExceptionSchema) },
        },
      },
      '484': {
        description: 'InvalidSmsRoleTrustRelationshipException',
        content: {
          'application/json': { schema: resolver(InvalidSmsRoleTrustRelationshipExceptionSchema) },
        },
      },
      '485': {
        description: 'InvalidEmailRoleAccessPolicyException',
        content: {
          'application/json': { schema: resolver(InvalidEmailRoleAccessPolicyExceptionSchema) },
        },
      },
      '486': {
        description: 'NotAuthorizedException',
        content: { 'application/json': { schema: resolver(NotAuthorizedExceptionSchema) } },
      },
      '487': {
        description: 'UserPoolTaggingException',
        content: { 'application/json': { schema: resolver(UserPoolTaggingExceptionSchema) } },
      },
      '488': {
        description: 'InternalErrorException',
        content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.CreateUserPool'),
    }),
  ),
  validator('json', CreateUserPoolRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
