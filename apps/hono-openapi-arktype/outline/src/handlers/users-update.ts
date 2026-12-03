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

export const usersUpdateHandler = new Hono().post(
  '/users.update',
  describeRoute({
    tags: ['Users'],
    summary: 'Update a user',
    description:
      'Update a users name or avatar. If no `id` is passed then the user associated with the authentication will be updated by default.',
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
    operationId: 'usersUpdate',
  }),
  validator(
    'json',
    type({
      'name?': type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
      'language?': 'string',
      'avatarUrl?': 'string.url',
      'preferences?': type({
        'sidebarSectionOrder?': type("'starred' | 'shared' | 'collections'")
          .array()
          .describe(
            'The order in which the top-level sections appear in the sidebar of the app UI.',
          ),
      }).describe(
        'User-level preference flags. Only the fields supplied are updated; existing values for other preferences are preserved.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
