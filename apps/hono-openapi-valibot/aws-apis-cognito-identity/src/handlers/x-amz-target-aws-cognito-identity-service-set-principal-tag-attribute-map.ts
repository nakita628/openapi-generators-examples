import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterExceptionSchema,
  NotAuthorizedExceptionSchema,
  TooManyRequestsExceptionSchema,
  InternalErrorExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SetPrincipalTagAttributeMapResponseSchema,
  SetPrincipalTagAttributeMapInputSchema,
} from '../components'

export const xAmzTargetAwsCognitoIdentityServiceSetPrincipalTagAttributeMapHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityService.SetPrincipalTagAttributeMap',
    describeRoute({
      operationId: 'SetPrincipalTagAttributeMap',
      description:
        'You can use this operation to use default (username and clientID) attribute or custom attribute mappings.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(SetPrincipalTagAttributeMapResponseSchema) },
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
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '484': {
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
        'x-amz-target': v.literal('AWSCognitoIdentityService.SetPrincipalTagAttributeMap'),
      }),
    ),
    validator('json', SetPrincipalTagAttributeMapInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
