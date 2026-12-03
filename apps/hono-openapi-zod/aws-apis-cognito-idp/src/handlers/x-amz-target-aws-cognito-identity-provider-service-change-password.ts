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
  LimitExceededExceptionSchema,
  InvalidPasswordExceptionSchema,
  PasswordResetRequiredExceptionSchema,
  UserNotConfirmedExceptionSchema,
  ForbiddenExceptionSchema,
  ChangePasswordResponseSchema,
  ChangePasswordRequestSchema,
} from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceChangePasswordHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.ChangePassword',
  describeRoute({
    operationId: 'ChangePassword',
    description:
      "<p>Changes the password for a specified user in a user pool.</p> <note> <p>Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html\">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ChangePasswordResponseSchema) } },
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
        description: 'InvalidPasswordException',
        content: { 'application/json': { schema: resolver(InvalidPasswordExceptionSchema) } },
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
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '486': {
        description: 'PasswordResetRequiredException',
        content: { 'application/json': { schema: resolver(PasswordResetRequiredExceptionSchema) } },
      },
      '487': {
        description: 'UserNotFoundException',
        content: { 'application/json': { schema: resolver(UserNotFoundExceptionSchema) } },
      },
      '488': {
        description: 'UserNotConfirmedException',
        content: { 'application/json': { schema: resolver(UserNotConfirmedExceptionSchema) } },
      },
      '489': {
        description: 'InternalErrorException',
        content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
      },
      '490': {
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
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.ChangePassword'),
    }),
  ),
  validator('json', ChangePasswordRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
