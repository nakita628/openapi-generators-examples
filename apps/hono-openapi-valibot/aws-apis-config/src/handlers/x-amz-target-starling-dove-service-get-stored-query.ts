import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  GetStoredQueryResponseSchema,
  GetStoredQueryRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceGetStoredQueryHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.GetStoredQuery',
  describeRoute({
    operationId: 'GetStoredQuery',
    description: 'Returns the details of a specific stored query.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetStoredQueryResponseSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': v.literal('StarlingDoveService.GetStoredQuery'),
    }),
  ),
  validator('json', GetStoredQueryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
