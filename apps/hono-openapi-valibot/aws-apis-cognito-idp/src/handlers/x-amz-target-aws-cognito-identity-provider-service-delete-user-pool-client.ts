import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  TooManyRequestsExceptionSchema,
  NotAuthorizedExceptionSchema,
  InternalErrorExceptionSchema,
  ConcurrentModificationExceptionSchema,
  DeleteUserPoolClientRequestSchema,
} from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceDeleteUserPoolClientHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DeleteUserPoolClient',
    describeRoute({
      operationId: 'DeleteUserPoolClient',
      description: 'Allows the developer to delete the user pool client.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'NotAuthorizedException',
          content: { 'application/json': { schema: resolver(NotAuthorizedExceptionSchema) } },
        },
        '484': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '485': {
          description: 'InternalErrorException',
          content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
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
        'x-amz-target': v.literal('AWSCognitoIdentityProviderService.DeleteUserPoolClient'),
      }),
    ),
    validator('json', DeleteUserPoolClientRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
