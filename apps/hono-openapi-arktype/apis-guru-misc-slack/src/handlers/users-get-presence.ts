import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const usersGetPresenceHandler = new Hono().get(
  '/users.getPresence',
  describeRoute({
    description: 'Gets user presence information.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/users.getPresence',
    },
    operationId: 'users_getPresence',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true, presence: 'active' } } },
            schema: resolver(
              type({
                'auto_away?': 'boolean',
                'connection_count?': 'number.integer',
                'last_activity?': 'number.integer',
                'manual_away?': 'boolean',
                ok: DefsOkTrueSchema,
                'online?': 'boolean',
                presence: 'string',
                '+': 'delete',
              }).describe(
                'Generated from users.getPresence with shasum e7251aec575d8863f9e0eb38663ae9dc26655f65',
              ),
            ),
          },
        },
        description:
          'When requesting information for a different user, this method just returns the current presence (either `active` or `away`).',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'invalid_auth', ok: false } } },
            schema: resolver(
              type({ error: 'string', ok: DefsOkFalseSchema })
                .narrow((data) =>
                  Object.entries(data).every(
                    ([key, value]) => ['error', 'ok'].includes(key) || type({}).allows(value),
                  ),
                )
                .describe('Schema for error response users.getPresence method'),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['users:read'] }],
    tags: ['users'],
  }),
  validator('query', type({ token: 'string', 'user?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
