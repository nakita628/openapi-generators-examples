import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminUsersSetExpirationHandler = new Hono().post(
  '/admin.users.setExpiration',
  describeRoute({
    description: 'Set an expiration for a guest user',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.users.setExpiration',
    },
    operationId: 'admin_users_setExpiration',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              v.pipe(
                v.looseObject({ ok: DefsOkTrueSchema }),
                v.description(
                  'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
                ),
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
              v.pipe(
                v.looseObject({ ok: DefsOkFalseSchema }),
                v.description(
                  'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
                ),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['admin.users:write'] }],
    tags: ['admin.users', 'admin'],
  }),
  validator('header', v.object({ token: v.string() })),
  validator(
    'form',
    v.object({
      expiration_ts: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Timestamp when guest account should be disabled.'),
      ),
      team_id: v.pipe(v.string(), v.description('The ID (`T1234`) of the workspace.')),
      user_id: v.pipe(v.string(), v.description('The ID of the user to set an expiration for.')),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
