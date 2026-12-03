import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ValidationExceptionSchema,
  DeleteStoredQueryResponseSchema,
  DeleteStoredQueryRequestSchema,
  ResourceNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDeleteStoredQueryHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeleteStoredQuery',
  describeRoute({
    operationId: 'DeleteStoredQuery',
    description:
      'Deletes the stored query for a single Amazon Web Services account and a single Amazon Web Services Region.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteStoredQueryResponseSchema) } },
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
      'x-amz-target': v.literal('StarlingDoveService.DeleteStoredQuery'),
    }),
  ),
  validator('json', DeleteStoredQueryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
