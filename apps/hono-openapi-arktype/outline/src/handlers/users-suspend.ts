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

export const usersSuspendHandler = new Hono().post(
  '/users.suspend',
  describeRoute({
    tags: ['Users'],
    summary: 'Suspend a user',
    description:
      'Suspending a user prevents the user from signing in. Users that are suspended are also not counted against billing totals in the hosted version.',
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
    operationId: 'usersSuspend',
  }),
  validator('json', type({ id: type('string.uuid').describe('Unique identifier for the user.') })),
  (c) => { throw new Error('Not implemented') },
)
