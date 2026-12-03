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
  InvalidLambdaResponseExceptionSchema,
  UsernameExistsExceptionSchema,
  InvalidPasswordExceptionSchema,
  InvalidUserPoolConfigurationExceptionSchema,
  PasswordResetRequiredExceptionSchema,
  UserNotConfirmedExceptionSchema,
  ForbiddenExceptionSchema,
  ConfirmDeviceResponseSchema,
  ConfirmDeviceRequestSchema,
} from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceConfirmDeviceHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.ConfirmDevice',
  describeRoute({
    operationId: 'ConfirmDevice',
    description:
      "<p>Confirms tracking of the device. This API call is the call that begins device tracking.</p> <note> <p>Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html\">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ConfirmDeviceResponseSchema) } },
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
        description: 'InvalidPasswordException',
        content: { 'application/json': { schema: resolver(InvalidPasswordExceptionSchema) } },
      },
      '484': {
        description: 'InvalidLambdaResponseException',
        content: { 'application/json': { schema: resolver(InvalidLambdaResponseExceptionSchema) } },
      },
      '485': {
        description: 'UsernameExistsException',
        content: { 'application/json': { schema: resolver(UsernameExistsExceptionSchema) } },
      },
      '486': {
        description: 'InvalidUserPoolConfigurationException',
        content: {
          'application/json': { schema: resolver(InvalidUserPoolConfigurationExceptionSchema) },
        },
      },
      '487': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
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
      'x-amz-target': z.literal('AWSCognitoIdentityProviderService.ConfirmDevice'),
    }),
  ),
  validator('json', ConfirmDeviceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
