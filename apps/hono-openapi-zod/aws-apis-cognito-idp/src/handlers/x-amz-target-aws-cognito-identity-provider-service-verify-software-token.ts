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
  InvalidUserPoolConfigurationExceptionSchema,
  PasswordResetRequiredExceptionSchema,
  UserNotConfirmedExceptionSchema,
  CodeMismatchExceptionSchema,
  SoftwareTokenMFANotFoundExceptionSchema,
  ForbiddenExceptionSchema,
  VerifySoftwareTokenResponseSchema,
  VerifySoftwareTokenRequestSchema,
  EnableSoftwareTokenMFAExceptionSchema,
} from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceVerifySoftwareTokenHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.VerifySoftwareToken',
    describeRoute({
      operationId: 'VerifySoftwareToken',
      description:
        "<p>Use this API to register a user's entered time-based one-time password (TOTP) code and mark the user's software token MFA status as \"verified\" if successful. The request takes an access token or a session string, but not both.</p> <note> <p>Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html\">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(VerifySoftwareTokenResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InvalidUserPoolConfigurationException',
          content: {
            'application/json': { schema: resolver(InvalidUserPoolConfigurationExceptionSchema) },
          },
        },
        '483': {
          description: 'NotAuthorizedException',
          content: { 'application/json': { schema: resolver(NotAuthorizedExceptionSchema) } },
        },
        '484': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '485': {
          description: 'PasswordResetRequiredException',
          content: {
            'application/json': { schema: resolver(PasswordResetRequiredExceptionSchema) },
          },
        },
        '486': {
          description: 'UserNotFoundException',
          content: { 'application/json': { schema: resolver(UserNotFoundExceptionSchema) } },
        },
        '487': {
          description: 'UserNotConfirmedException',
          content: { 'application/json': { schema: resolver(UserNotConfirmedExceptionSchema) } },
        },
        '488': {
          description: 'InternalErrorException',
          content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
        },
        '489': {
          description: 'EnableSoftwareTokenMFAException',
          content: {
            'application/json': { schema: resolver(EnableSoftwareTokenMFAExceptionSchema) },
          },
        },
        '490': {
          description: 'NotAuthorizedException',
          content: { 'application/json': { schema: resolver(NotAuthorizedExceptionSchema) } },
        },
        '491': {
          description: 'SoftwareTokenMFANotFoundException',
          content: {
            'application/json': { schema: resolver(SoftwareTokenMFANotFoundExceptionSchema) },
          },
        },
        '492': {
          description: 'CodeMismatchException',
          content: { 'application/json': { schema: resolver(CodeMismatchExceptionSchema) } },
        },
        '493': {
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
        'x-amz-target': z.literal('AWSCognitoIdentityProviderService.VerifySoftwareToken'),
      }),
    ),
    validator('json', VerifySoftwareTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
