import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminUsersListHandler = new Hono().get(
  '/admin.users.list',
  describeRoute({
    description: 'List users on a workspace',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.users.list',
    },
    operationId: 'admin_users_list',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  ok: true,
                  users: [
                    {
                      email: 'bront@slack.com',
                      id: 'T1234',
                      is_admin: false,
                      is_bot: false,
                      is_owner: false,
                      is_primary_owner: false,
                      is_restricted: false,
                      is_ultra_restricted: false,
                    },
                  ],
                },
              },
            },
            schema: resolver(
              type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
                'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
              ),
            ),
          },
        },
        description: 'Typical success response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'invalid_auth', ok: false } } },
            schema: resolver(
              type({ ok: DefsOkFalseSchema, '+': 'delete' }).describe(
                'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['admin.users:read'] }],
    tags: ['admin.users', 'admin'],
  }),
  validator(
    'query',
    type({
      team_id: 'string',
      'cursor?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  validator('header', type({ token: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
