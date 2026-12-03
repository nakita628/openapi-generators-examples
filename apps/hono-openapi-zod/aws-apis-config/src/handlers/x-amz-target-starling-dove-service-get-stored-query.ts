import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.GetStoredQuery'),
    }),
  ),
  validator('json', GetStoredQueryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
