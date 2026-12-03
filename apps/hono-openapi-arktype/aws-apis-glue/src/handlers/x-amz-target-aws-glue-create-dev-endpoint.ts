import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  AlreadyExistsExceptionSchema,
  ResourceNumberLimitExceededExceptionSchema,
  InternalServiceExceptionSchema,
  OperationTimeoutExceptionSchema,
  AccessDeniedExceptionSchema,
  IdempotentParameterMismatchExceptionSchema,
  CreateDevEndpointResponseSchema,
  CreateDevEndpointRequestSchema,
  ValidationExceptionSchema,
} from '../components'

export const xAmzTargetAwsGlueCreateDevEndpointHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.CreateDevEndpoint',
  describeRoute({
    operationId: 'CreateDevEndpoint',
    description: 'Creates a new development endpoint.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateDevEndpointResponseSchema) } },
      },
      '480': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'AlreadyExistsException',
        content: { 'application/json': { schema: resolver(AlreadyExistsExceptionSchema) } },
      },
      '482': {
        description: 'IdempotentParameterMismatchException',
        content: {
          'application/json': { schema: resolver(IdempotentParameterMismatchExceptionSchema) },
        },
      },
      '483': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '484': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
      },
      '485': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '486': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '487': {
        description: 'ResourceNumberLimitExceededException',
        content: {
          'application/json': { schema: resolver(ResourceNumberLimitExceededExceptionSchema) },
        },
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
      'x-amz-target': "'AWSGlue.CreateDevEndpoint'",
    }),
  ),
  validator('json', CreateDevEndpointRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
