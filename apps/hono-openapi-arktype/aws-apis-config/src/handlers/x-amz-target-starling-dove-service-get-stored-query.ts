import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.GetStoredQuery'",
    }),
  ),
  validator('json', GetStoredQueryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
