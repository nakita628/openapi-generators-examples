import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  UserSchema,
  UserRoleSchema,
  PolicySchema,
  NotFoundResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const usersUpdateRoleHandler = new Hono().post(
  '/users.update_role',
  describeRoute({
    tags: ['Users'],
    summary: 'Change a users role',
    description: 'Change the role of a user, only available to admin authorization.',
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
    operationId: 'usersUpdateRole',
  }),
  validator(
    'json',
    type({
      id: type('string.uuid').describe('Unique identifier for the user.'),
      role: UserRoleSchema,
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
