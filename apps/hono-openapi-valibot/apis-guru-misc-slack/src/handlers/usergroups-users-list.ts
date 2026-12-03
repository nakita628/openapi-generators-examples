import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.pipe(
                v.strictObject({ ok: DefsOkTrueSchema, users: v.array(DefsUserIdSchema) }),
                v.description('Schema for successful response from usergroups.users.list method'),
              ),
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
              v.pipe(
                v.strictObject({
                  callstack: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Note: PHP callstack is only visible in dev/qa'),
                    ),
                  ),
                  error: v.picklist([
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
                }),
                v.description('Schema for error response from usergroups.users.list method'),
              ),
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
    v.object({
      token: v.string(),
      include_disabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      usergroup: v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
