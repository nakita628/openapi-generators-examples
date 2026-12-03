import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  ForbiddenExceptionSchema,
  UpdateDeviceStatusResponseSchema,
  UpdateDeviceStatusRequestSchema,
} from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceUpdateDeviceStatusHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.UpdateDeviceStatus',
  describeRoute({
    operationId: 'UpdateDeviceStatus',
    description:
      "<p>Updates the device status.</p> <note> <p>Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For more information about authorization models in Amazon Cognito, see <a href=\"https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html\">Using the Amazon Cognito native and OIDC APIs</a>.</p> </note>",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateDeviceStatusResponseSchema) } },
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
        description: 'NotAuthorizedException',
        content: { 'application/json': { schema: resolver(NotAuthorizedExceptionSchema) } },
      },
      '483': {
        description: 'InvalidUserPoolConfigurationException',
        content: {
          'application/json': { schema: resolver(InvalidUserPoolConfigurationExceptionSchema) },
        },
      },
      '484': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
      },
      '485': {
        description: 'PasswordResetRequiredException',
        content: { 'application/json': { schema: resolver(PasswordResetRequiredExceptionSchema) } },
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
        description: 'ForbiddenException',
        content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSCognitoIdentityProviderService.UpdateDeviceStatus'),
    }),
  ),
  validator('json', UpdateDeviceStatusRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
