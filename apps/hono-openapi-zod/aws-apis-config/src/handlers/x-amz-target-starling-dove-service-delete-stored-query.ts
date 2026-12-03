import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.DeleteStoredQuery'),
    }),
  ),
  validator('json', DeleteStoredQueryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
