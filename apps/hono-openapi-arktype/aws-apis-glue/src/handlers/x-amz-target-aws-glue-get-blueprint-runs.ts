import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  EntityNotFoundExceptionSchema,
  OperationTimeoutExceptionSchema,
  GetBlueprintRunsResponseSchema,
  GetBlueprintRunsRequestSchema,
} from '../components'

export const xAmzTargetAwsGlueGetBlueprintRunsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetBlueprintRuns',
  describeRoute({
    operationId: 'GetBlueprintRuns',
    description: 'Retrieves the details of blueprint runs for a specified blueprint.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetBlueprintRunsResponseSchema) } },
      },
      '480': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '482': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
      },
      '483': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'AWSGlue.GetBlueprintRuns'",
    }),
  ),
  validator('json', GetBlueprintRunsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
