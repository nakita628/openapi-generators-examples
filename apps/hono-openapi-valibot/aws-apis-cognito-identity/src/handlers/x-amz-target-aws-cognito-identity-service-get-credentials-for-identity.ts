import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterExceptionSchema,
  NotAuthorizedExceptionSchema,
  ResourceConflictExceptionSchema,
  TooManyRequestsExceptionSchema,
  InternalErrorExceptionSchema,
  ResourceNotFoundExceptionSchema,
  GetCredentialsForIdentityResponseSchema,
  GetCredentialsForIdentityInputSchema,
  InvalidIdentityPoolConfigurationExceptionSchema,
  ExternalServiceExceptionSchema,
} from '../components'

export const xAmzTargetAwsCognitoIdentityServiceGetCredentialsForIdentityHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityService.GetCredentialsForIdentity',
  describeRoute({
    operationId: 'GetCredentialsForIdentity',
    description:
      '<p>Returns credentials for the provided identity ID. Any provided logins will be validated against supported login providers. If the token is for cognito-identity.amazonaws.com, it will be passed through to AWS Security Token Service with the appropriate role for the token.</p> <p>This is a public API. You do not need any credentials to call this API.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetCredentialsForIdentityResponseSchema) },
        },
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
        description: 'ResourceConflictException',
        content: { 'application/json': { schema: resolver(ResourceConflictExceptionSchema) } },
      },
      '484': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
      },
      '485': {
        description: 'InvalidIdentityPoolConfigurationException',
        content: {
          'application/json': { schema: resolver(InvalidIdentityPoolConfigurationExceptionSchema) },
        },
      },
      '486': {
        description: 'InternalErrorException',
        content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
      },
      '487': {
        description: 'ExternalServiceException',
        content: { 'application/json': { schema: resolver(ExternalServiceExceptionSchema) } },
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
      'x-amz-target': v.literal('AWSCognitoIdentityService.GetCredentialsForIdentity'),
    }),
  ),
  validator('json', GetCredentialsForIdentityInputSchema),
  (c) => { throw new Error('Not implemented') },
)
