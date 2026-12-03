import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NotFoundResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const usersDeleteHandler = new Hono().post(
  '/users.delete',
  describeRoute({
    tags: ['Users'],
    summary: 'Delete a user',
    description:
      'Deleting a user removes the object entirely. In almost every circumstance it is preferable to suspend a user, as a deleted user can be recreated by signing in with SSO again.',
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
    operationId: 'usersDelete',
  }),
  validator('json', type({ id: type('string.uuid').describe('Unique identifier for the user.') })),
  (c) => { throw new Error('Not implemented') },
)
