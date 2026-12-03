import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  InvalidUserPoolConfigurationExceptionSchema,
  PasswordResetRequiredExceptionSchema,
  UserNotConfirmedExceptionSchema,
  ForbiddenExceptionSchema,
  InitiateAuthResponseSchema,
  InitiateAuthRequestSchema,
} from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceInitiateAuthHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.InitiateAuth',
  describeRoute({
    operationId: 'InitiateAuth',
    description:
      '<p>Initiates sign-in for a user in the Amazon Cognito user directory. You can\'t sign in a user with a federated IdP with <code>InitiateAuth</code>. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-identity-federation.html"> Adding user pool sign-in through a third party</a>.</p> <note> <p>Amazon Cognito doesn\'t evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can\'t use IAM credentials to authorize requests, and you can\'t grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note> <note> <p>This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with <a href="https://console.aws.amazon.com/pinpoint/home/">Amazon Pinpoint</a>. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in.</p> <p>If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Service, Amazon Simple Notification Service might place your account in the SMS sandbox. In <i> <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">sandbox mode</a> </i>, you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-sms-settings.html"> SMS message settings for Amazon Cognito user pools</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(InitiateAuthResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '482': {
        description: 'NotAuthorizedException',
        content: { 'application/json': { schema: resolver(NotAuthorizedExceptionSchema) } },
      },
      '483': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
      },
      '484': {
        description: 'UnexpectedLambdaException',
        content: { 'application/json': { schema: resolver(UnexpectedLambdaExceptionSchema) } },
      },
      '485': {
        description: 'InvalidUserPoolConfigurationException',
        content: {
          'application/json': { schema: resolver(InvalidUserPoolConfigurationExceptionSchema) },
        },
      },
      '486': {
        description: 'UserLambdaValidationException',
        content: { 'application/json': { schema: resolver(UserLambdaValidationExceptionSchema) } },
      },
      '487': {
        description: 'InvalidLambdaResponseException',
        content: { 'application/json': { schema: resolver(InvalidLambdaResponseExceptionSchema) } },
      },
      '488': {
        description: 'PasswordResetRequiredException',
        content: { 'application/json': { schema: resolver(PasswordResetRequiredExceptionSchema) } },
      },
      '489': {
        description: 'UserNotFoundException',
        content: { 'application/json': { schema: resolver(UserNotFoundExceptionSchema) } },
      },
      '490': {
        description: 'UserNotConfirmedException',
        content: { 'application/json': { schema: resolver(UserNotConfirmedExceptionSchema) } },
      },
      '491': {
        description: 'InternalErrorException',
        content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
      },
      '492': {
        description: 'InvalidSmsRoleAccessPolicyException',
        content: {
          'application/json': { schema: resolver(InvalidSmsRoleAccessPolicyExceptionSchema) },
        },
      },
      '493': {
        description: 'InvalidSmsRoleTrustRelationshipException',
        content: {
          'application/json': { schema: resolver(InvalidSmsRoleTrustRelationshipExceptionSchema) },
        },
      },
      '494': {
        description: 'ForbiddenException',
        content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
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
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.InitiateAuth'),
    }),
  ),
  validator('json', InitiateAuthRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
