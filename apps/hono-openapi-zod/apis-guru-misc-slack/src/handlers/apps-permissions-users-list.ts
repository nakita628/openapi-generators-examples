import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const appsPermissionsUsersListHandler = new Hono().get(
  '/apps.permissions.users.list',
  describeRoute({
    description: 'Returns list of user grants and corresponding scopes this app has on a team.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/apps.permissions.users.list',
    },
    operationId: 'apps_permissions_users_list',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  ok: true,
                  resources: [
                    { id: 'U0DES3UAN', scopes: ['dnd:write:user', 'reminders:write:user'] },
                    { id: 'U024BFF1M', scopes: ['reminders:write:user'] },
                  ],
                  response_metadata: { next_cursor: 'dGVhbTdPMUg5UkFTT0w=' },
                },
              },
            },
            schema: resolver(
              z
                .looseObject({ ok: DefsOkTrueSchema })
                .meta({
                  description:
                    'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
                }),
            ),
          },
        },
        description: 'Typical successful paginated response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'invalid_cursor', ok: false } } },
            schema: resolver(
              z
                .looseObject({ ok: DefsOkFalseSchema })
                .meta({
                  description:
                    'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
                }),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['none'] }],
    tags: ['apps.permissions.users', 'apps'],
  }),
  validator(
    'query',
    z.object({
      token: z.string(),
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
