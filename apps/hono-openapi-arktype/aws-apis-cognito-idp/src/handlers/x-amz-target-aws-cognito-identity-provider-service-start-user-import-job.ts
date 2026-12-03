import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  TooManyRequestsExceptionSchema,
  NotAuthorizedExceptionSchema,
  InternalErrorExceptionSchema,
  PreconditionNotMetExceptionSchema,
  StartUserImportJobResponseSchema,
  StartUserImportJobRequestSchema,
} from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceStartUserImportJobHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityProviderService.StartUserImportJob',
  describeRoute({
    operationId: 'StartUserImportJob',
    description: 'Starts the user import.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StartUserImportJobResponseSchema) } },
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
        description: 'InternalErrorException',
        content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
      },
      '484': {
        description: 'PreconditionNotMetException',
        content: { 'application/json': { schema: resolver(PreconditionNotMetExceptionSchema) } },
      },
      '485': {
        description: 'NotAuthorizedException',
        content: { 'application/json': { schema: resolver(NotAuthorizedExceptionSchema) } },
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
      'x-amz-target': "'AWSCognitoIdentityProviderService.StartUserImportJob'",
    }),
  ),
  validator('json', StartUserImportJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
