import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z
                .looseObject({
                  auto_away: z.boolean().exactOptional(),
                  connection_count: z.int().exactOptional(),
                  last_activity: z.int().exactOptional(),
                  manual_away: z.boolean().exactOptional(),
                  ok: DefsOkTrueSchema,
                  online: z.boolean().exactOptional(),
                  presence: z.string(),
                })
                .meta({
                  description:
                    'Generated from users.getPresence with shasum e7251aec575d8863f9e0eb38663ae9dc26655f65',
                }),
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
              z
                .looseObject({ error: z.string(), ok: DefsOkFalseSchema })
                .refine((val) =>
                  Object.entries(val).every(
                    ([key, value]) =>
                      ['error', 'ok'].includes(key) || z.object({}).safeParse(value).success,
                  ),
                )
                .meta({ description: 'Schema for error response users.getPresence method' }),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['users:read'] }],
    tags: ['users'],
  }),
  validator('query', z.object({ token: z.string(), user: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
