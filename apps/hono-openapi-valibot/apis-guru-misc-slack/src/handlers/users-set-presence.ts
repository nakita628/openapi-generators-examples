import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const usersSetPresenceHandler = new Hono().post(
  '/users.setPresence',
  describeRoute({
    description: 'Manually sets user presence.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/users.setPresence',
    },
    operationId: 'users_setPresence',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              v.pipe(
                v.strictObject({ ok: DefsOkTrueSchema }),
                v.description('Schema for successful response from users.setPresence method'),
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
                v.strictObject({
                  callstack: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Note: PHP callstack is only visible in dev/qa'),
                    ),
                  ),
                  error: v.picklist([
                    'invalid_presence',
                    'not_authed',
                    'invalid_auth',
                    'account_inactive',
                    'token_revoked',
                    'no_permission',
                    'org_login_required',
                    'invalid_arg_name',
                    'invalid_array_arg',
                    'invalid_charset',
                    'invalid_form_data',
                    'invalid_post_type',
                    'missing_post_type',
                    'team_added_to_org',
                    'invalid_json',
                    'json_not_object',
                    'request_timeout',
                    'upgrade_required',
                    'fatal_error',
                  ]),
                  ok: DefsOkFalseSchema,
                }),
                v.description('Schema for error response from users.setPresence method'),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['users:write'] }],
    tags: ['users'],
  }),
  validator('header', v.object({ token: v.string() })),
  validator(
    'form',
    v.object({ presence: v.pipe(v.string(), v.description('Either `auto` or `away`')) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
