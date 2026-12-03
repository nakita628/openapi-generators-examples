import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  TooManyRequestsExceptionSchema,
  NotAuthorizedExceptionSchema,
  InternalErrorExceptionSchema,
  ConcurrentModificationExceptionSchema,
  DeleteIdentityProviderRequestSchema,
  UnsupportedIdentityProviderExceptionSchema,
} from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceDeleteIdentityProviderHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteIdentityProvider',
    describeRoute({
      operationId: 'DeleteIdentityProvider',
      description: 'Deletes an IdP for a user pool.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'UnsupportedIdentityProviderException',
          content: {
            'application/json': { schema: resolver(UnsupportedIdentityProviderExceptionSchema) },
          },
        },
        '482': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'NotAuthorizedException',
          content: { 'application/json': { schema: resolver(NotAuthorizedExceptionSchema) } },
        },
        '485': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '486': {
          description: 'InternalErrorException',
          content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityProviderService.DeleteIdentityProvider'",
      }),
    ),
    validator('json', DeleteIdentityProviderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
