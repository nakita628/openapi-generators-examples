import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.pipe(
                v.looseObject({
                  auto_away: v.optional(v.boolean()),
                  connection_count: v.optional(v.pipe(v.number(), v.integer())),
                  last_activity: v.optional(v.pipe(v.number(), v.integer())),
                  manual_away: v.optional(v.boolean()),
                  ok: DefsOkTrueSchema,
                  online: v.optional(v.boolean()),
                  presence: v.string(),
                }),
                v.description(
                  'Generated from users.getPresence with shasum e7251aec575d8863f9e0eb38663ae9dc26655f65',
                ),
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
              v.pipe(
                v.pipe(
                  v.looseObject({ error: v.string(), ok: DefsOkFalseSchema }),
                  v.check((input) =>
                    Object.entries(input).every(
                      ([key, value]) =>
                        ['error', 'ok'].includes(key) || v.safeParse(v.object({}), value).success,
                    ),
                  ),
                ),
                v.description('Schema for error response users.getPresence method'),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['users:read'] }],
    tags: ['users'],
  }),
  validator('query', v.object({ token: v.string(), user: v.optional(v.string()) })),
  (c) => { throw new Error('Not implemented') },
)
