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
  TooManyFailedAttemptsExceptionSchema,
  InvalidLambdaResponseExceptionSchema,
  LimitExceededExceptionSchema,
  AliasExistsExceptionSchema,
  CodeMismatchExceptionSchema,
  ExpiredCodeExceptionSchema,
  ForbiddenExceptionSchema,
  ConfirmSignUpResponseSchema,
  ConfirmSignUpRequestSchema,
} from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceConfirmSignUpHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmSignUp',
  describeRoute({
    operationId: 'ConfirmSignUp',
    description:
      "<p>Confirms registration of a new user.</p> <note> <p>Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html\">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ConfirmSignUpResponseSchema) } },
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
        description: 'UnexpectedLambdaException',
        content: { 'application/json': { schema: resolver(UnexpectedLambdaExceptionSchema) } },
      },
      '483': {
        description: 'UserLambdaValidationException',
        content: { 'application/json': { schema: resolver(UserLambdaValidationExceptionSchema) } },
      },
      '484': {
        description: 'NotAuthorizedException',
        content: { 'application/json': { schema: resolver(NotAuthorizedExceptionSchema) } },
      },
      '485': {
        description: 'TooManyFailedAttemptsException',
        content: { 'application/json': { schema: resolver(TooManyFailedAttemptsExceptionSchema) } },
      },
      '486': {
        description: 'CodeMismatchException',
        content: { 'application/json': { schema: resolver(CodeMismatchExceptionSchema) } },
      },
      '487': {
        description: 'ExpiredCodeException',
        content: { 'application/json': { schema: resolver(ExpiredCodeExceptionSchema) } },
      },
      '488': {
        description: 'InvalidLambdaResponseException',
        content: { 'application/json': { schema: resolver(InvalidLambdaResponseExceptionSchema) } },
      },
      '489': {
        description: 'AliasExistsException',
        content: { 'application/json': { schema: resolver(AliasExistsExceptionSchema) } },
      },
      '490': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
      },
      '491': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '492': {
        description: 'UserNotFoundException',
        content: { 'application/json': { schema: resolver(UserNotFoundExceptionSchema) } },
      },
      '493': {
        description: 'InternalErrorException',
        content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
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
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.ConfirmSignUp'),
    }),
  ),
  validator('json', ConfirmSignUpRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
