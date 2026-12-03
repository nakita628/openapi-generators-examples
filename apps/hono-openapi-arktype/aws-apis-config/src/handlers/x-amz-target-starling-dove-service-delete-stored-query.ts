import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.DeleteStoredQuery'",
    }),
  ),
  validator('json', DeleteStoredQueryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
