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
  InvalidPasswordExceptionSchema,
  InvalidSmsRoleAccessPolicyExceptionSchema,
  InvalidSmsRoleTrustRelationshipExceptionSchema,
  AliasExistsExceptionSchema,
  InvalidUserPoolConfigurationExceptionSchema,
  MFAMethodNotFoundExceptionSchema,
  PasswordResetRequiredExceptionSchema,
  UserNotConfirmedExceptionSchema,
  CodeMismatchExceptionSchema,
  ExpiredCodeExceptionSchema,
  SoftwareTokenMFANotFoundExceptionSchema,
  ForbiddenExceptionSchema,
  RespondToAuthChallengeResponseSchema,
  RespondToAuthChallengeRequestSchema,
} from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceRespondToAuthChallengeHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.RespondToAuthChallenge',
    describeRoute({
      operationId: 'RespondToAuthChallenge',
      description:
        '<p>Responds to the authentication challenge.</p> <note> <p>Amazon Cognito doesn\'t evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can\'t use IAM credentials to authorize requests, and you can\'t grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note> <note> <p>This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to register an origination phone number before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with <a href="https://console.aws.amazon.com/pinpoint/home/">Amazon Pinpoint</a>. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up, activate their accounts, or sign in.</p> <p>If you have never used SMS text messages with Amazon Cognito or any other Amazon Web Service, Amazon Simple Notification Service might place your account in the SMS sandbox. In <i> <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-sms-sandbox.html">sandbox mode</a> </i>, you can send messages only to verified phone numbers. After you test your app while in the sandbox environment, you can move out of the sandbox and into production. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-sms-settings.html"> SMS message settings for Amazon Cognito user pools</a> in the <i>Amazon Cognito Developer Guide</i>.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(RespondToAuthChallengeResponseSchema) },
          },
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
          description: 'CodeMismatchException',
          content: { 'application/json': { schema: resolver(CodeMismatchExceptionSchema) } },
        },
        '484': {
          description: 'ExpiredCodeException',
          content: { 'application/json': { schema: resolver(ExpiredCodeExceptionSchema) } },
        },
        '485': {
          description: 'UnexpectedLambdaException',
          content: { 'application/json': { schema: resolver(UnexpectedLambdaExceptionSchema) } },
        },
        '486': {
          description: 'UserLambdaValidationException',
          content: {
            'application/json': { schema: resolver(UserLambdaValidationExceptionSchema) },
          },
        },
        '487': {
          description: 'InvalidPasswordException',
          content: { 'application/json': { schema: resolver(InvalidPasswordExceptionSchema) } },
        },
        '488': {
          description: 'InvalidLambdaResponseException',
          content: {
            'application/json': { schema: resolver(InvalidLambdaResponseExceptionSchema) },
          },
        },
        '489': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '490': {
          description: 'InvalidUserPoolConfigurationException',
          content: {
            'application/json': { schema: resolver(InvalidUserPoolConfigurationExceptionSchema) },
          },
        },
        '491': {
          description: 'MFAMethodNotFoundException',
          content: { 'application/json': { schema: resolver(MFAMethodNotFoundExceptionSchema) } },
        },
        '492': {
          description: 'PasswordResetRequiredException',
          content: {
            'application/json': { schema: resolver(PasswordResetRequiredExceptionSchema) },
          },
        },
        '493': {
          description: 'UserNotFoundException',
          content: { 'application/json': { schema: resolver(UserNotFoundExceptionSchema) } },
        },
        '494': {
          description: 'UserNotConfirmedException',
          content: { 'application/json': { schema: resolver(UserNotConfirmedExceptionSchema) } },
        },
        '495': {
          description: 'InvalidSmsRoleAccessPolicyException',
          content: {
            'application/json': { schema: resolver(InvalidSmsRoleAccessPolicyExceptionSchema) },
          },
        },
        '496': {
          description: 'InvalidSmsRoleTrustRelationshipException',
          content: {
            'application/json': {
              schema: resolver(InvalidSmsRoleTrustRelationshipExceptionSchema),
            },
          },
        },
        '497': {
          description: 'AliasExistsException',
          content: { 'application/json': { schema: resolver(AliasExistsExceptionSchema) } },
        },
        '498': {
          description: 'InternalErrorException',
          content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
        },
        '499': {
          description: 'SoftwareTokenMFANotFoundException',
          content: {
            'application/json': { schema: resolver(SoftwareTokenMFANotFoundExceptionSchema) },
          },
        },
        '500': {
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
        'x-amz-target': z.literal('AWSCognitoIdentityProviderService.RespondToAuthChallenge'),
      }),
    ),
    validator('json', RespondToAuthChallengeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
