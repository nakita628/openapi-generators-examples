import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  TooManyRequestsExceptionSchema,
  NotAuthorizedExceptionSchema,
  InternalErrorExceptionSchema,
  DescribeUserImportJobResponseSchema,
  DescribeUserImportJobRequestSchema,
} from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceDescribeUserImportJobHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.DescribeUserImportJob',
    describeRoute({
      operationId: 'DescribeUserImportJob',
      description: 'Describes the user import job.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeUserImportJobResponseSchema) },
          },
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
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'NotAuthorizedException',
          content: { 'application/json': { schema: resolver(NotAuthorizedExceptionSchema) } },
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
        'x-amz-target': "'AWSCognitoIdentityProviderService.DescribeUserImportJob'",
      }),
    ),
    validator('json', DescribeUserImportJobRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
