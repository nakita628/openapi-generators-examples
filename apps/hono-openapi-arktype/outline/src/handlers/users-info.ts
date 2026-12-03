import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  UserSchema,
  PolicySchema,
  NotFoundResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const usersInfoHandler = new Hono().post(
  '/users.info',
  describeRoute({
    tags: ['Users'],
    summary: 'Retrieve a user',
    description:
      'Retrieve the details of a user by their unique identifier, including their name, email, avatar, and role within the workspace.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              type({ 'data?': UserSchema, 'policies?': type(PolicySchema).array() }),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'usersInfo',
  }),
  validator('json', type({ id: type('string.uuid').describe('Unique identifier for the user.') })),
  (c) => { throw new Error('Not implemented') },
)
