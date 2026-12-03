import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NotFoundResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const fileOperationsDeleteHandler = new Hono().post(
  '/fileOperations.delete',
  describeRoute({
    tags: ['FileOperations'],
    summary: 'Delete a file operation',
    description:
      'Delete a file operation and its associated files. This is useful for cleaning up completed or failed import/export operations.',
    responses: {
      '200': {
        description: 'OK',
        content: { 'application/json': { schema: resolver(type({ 'success?': 'boolean' })) } },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'fileOperationsDelete',
  }),
  validator(
    'json',
    type({ id: type('string.uuid').describe('Unique identifier for the file operation.') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
