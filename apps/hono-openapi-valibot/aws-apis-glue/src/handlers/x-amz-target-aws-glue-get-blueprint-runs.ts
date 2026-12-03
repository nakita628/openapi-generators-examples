import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
      'x-amz-target': v.literal('AWSGlue.GetBlueprintRuns'),
    }),
  ),
  validator('json', GetBlueprintRunsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
