import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServiceExceptionSchema,
  EntityNotFoundExceptionSchema,
  OperationTimeoutExceptionSchema,
  GetBlueprintRunResponseSchema,
  GetBlueprintRunRequestSchema,
} from '../components'

export const xAmzTargetAwsGlueGetBlueprintRunHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetBlueprintRun',
  describeRoute({
    operationId: 'GetBlueprintRun',
    description: 'Retrieves the details of a blueprint run.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetBlueprintRunResponseSchema) } },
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
      'x-amz-target': v.literal('AWSGlue.GetBlueprintRun'),
    }),
  ),
  validator('json', GetBlueprintRunRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
