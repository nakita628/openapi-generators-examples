import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const apiKeysDeleteHandler = new Hono().post(
  '/apiKeys.delete',
  describeRoute({
    tags: ['ApiKeys'],
    summary: 'Delete an API key',
    description:
      'Permanently revoke an API key. Any requests made with the key afterwards will be rejected.',
    responses: {
      '200': {
        description: 'OK',
        content: { 'application/json': { schema: resolver(type({ 'success?': 'boolean' })) } },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'apiKeysDelete',
  }),
  validator(
    'json',
    type({ id: type('string.uuid').describe('Unique identifier for the API key.') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
