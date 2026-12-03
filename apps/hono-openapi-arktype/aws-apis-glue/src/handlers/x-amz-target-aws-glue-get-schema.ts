import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  EntityNotFoundExceptionSchema,
  AccessDeniedExceptionSchema,
  GetSchemaResponseSchema,
  GetSchemaInputSchema,
} from '../components'

export const xAmzTargetAwsGlueGetSchemaHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetSchema',
  describeRoute({
    operationId: 'GetSchema',
    description: 'Describes the specified schema in detail.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetSchemaResponseSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '482': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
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
      'x-amz-target': "'AWSGlue.GetSchema'",
    }),
  ),
  validator('json', GetSchemaInputSchema),
  (c) => { throw new Error('Not implemented') },
)
