import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterExceptionSchema,
  NotAuthorizedExceptionSchema,
  TooManyRequestsExceptionSchema,
  InternalErrorExceptionSchema,
  ResourceNotFoundExceptionSchema,
  GetPrincipalTagAttributeMapResponseSchema,
  GetPrincipalTagAttributeMapInputSchema,
} from '../components'

export const xAmzTargetAwsCognitoIdentityServiceGetPrincipalTagAttributeMapHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityService.GetPrincipalTagAttributeMap',
    describeRoute({
      operationId: 'GetPrincipalTagAttributeMap',
      description:
        'Use <code>GetPrincipalTagAttributeMap</code> to list all mappings between <code>PrincipalTags</code> and user attributes.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetPrincipalTagAttributeMapResponseSchema) },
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
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSCognitoIdentityService.GetPrincipalTagAttributeMap'",
      }),
    ),
    validator('json', GetPrincipalTagAttributeMapInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
