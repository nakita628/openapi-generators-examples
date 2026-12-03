import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  EntityNotFoundExceptionSchema,
  OperationTimeoutExceptionSchema,
  GetWorkflowRunPropertiesResponseSchema,
  GetWorkflowRunPropertiesRequestSchema,
} from '../components'

export const xAmzTargetAwsGlueGetWorkflowRunPropertiesHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetWorkflowRunProperties',
  describeRoute({
    operationId: 'GetWorkflowRunProperties',
    description: 'Retrieves the workflow run properties which were set during the run.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetWorkflowRunPropertiesResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '483': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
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
      'x-amz-target': "'AWSGlue.GetWorkflowRunProperties'",
    }),
  ),
  validator('json', GetWorkflowRunPropertiesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
