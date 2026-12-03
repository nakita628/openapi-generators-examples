import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DefsOkFalseSchema, DefsOkTrueSchema, DefsUserIdSchema } from '../components'

export const usergroupsUsersListHandler = new Hono().get(
  '/usergroups.users.list',
  describeRoute({
    description: 'List all users in a User Group',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/usergroups.users.list',
    },
    operationId: 'usergroups_users_list',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true, users: ['U060R4BJ4', 'W123A4BC5'] } } },
            schema: resolver(
              z
                .strictObject({ ok: DefsOkTrueSchema, users: z.array(DefsUserIdSchema) })
                .meta({
                  description: 'Schema for successful response from usergroups.users.list method',
                }),
            ),
          },
        },
        description: 'Standard success response when used with a user token',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'invalid_auth', ok: false } } },
            schema: resolver(
              z
                .strictObject({
                  callstack: z
                    .string()
                    .meta({ description: 'Note: PHP callstack is only visible in dev/qa' })
                    .exactOptional(),
                  error: z.enum([
                    'not_authed',
                    'invalid_auth',
                    'account_inactive',
                    'token_revoked',
                    'no_permission',
                    'org_login_required',
                    'user_is_bot',
                    'user_is_restricted',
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
                    'upgrade_require',
                    'fatal_error',
                    'missing_charset',
                    'superfluous_charset',
                  ]),
                  ok: DefsOkFalseSchema,
                })
                .meta({
                  description: 'Schema for error response from usergroups.users.list method',
                }),
            ),
          },
        },
        description: 'Standard failure response when used with an invalid token',
      },
    },
    security: [{ slackAuth: ['usergroups:read'] }],
    tags: ['usergroups.users', 'usergroups'],
  }),
  validator(
    'query',
    z.object({
      token: z.string(),
      include_disabled: z.stringbool().exactOptional(),
      usergroup: z.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
