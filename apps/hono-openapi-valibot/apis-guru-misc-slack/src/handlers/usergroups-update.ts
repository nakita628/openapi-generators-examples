import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsSubteamSchema } from '../components'

export const usergroupsUpdateHandler = new Hono().post(
  '/usergroups.update',
  describeRoute({
    description: 'Update an existing User Group',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/usergroups.update',
    },
    operationId: 'usergroups_update',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  ok: true,
                  usergroup: {
                    auto_type: null,
                    created_by: 'U060R4BJ4',
                    date_create: 1447096577,
                    date_delete: 0,
                    date_update: 1447102109,
                    deleted_by: null,
                    description: 'Marketing gurus, PR experts and product advocates.',
                    handle: 'marketing-team',
                    id: 'S0616NG6M',
                    is_external: false,
                    is_usergroup: true,
                    name: 'Marketing Team',
                    prefs: { channels: [], groups: [] },
                    team_id: 'T060R4BHN',
                    updated_by: 'U060R4BJ4',
                    user_count: 1,
                    users: ['U060R4BJ4', 'U060RNRCZ'],
                  },
                },
              },
            },
            schema: resolver(
              v.pipe(
                v.strictObject({ ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema }),
                v.description('Schema for successful response from usergroups.update method'),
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
                    'permission_denied',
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
                v.description('Schema for error response from usergroups.update method'),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['usergroups:write'] }],
    tags: ['usergroups'],
  }),
  validator('header', v.object({ token: v.string() })),
  validator(
    'form',
    v.object({
      channels: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A comma separated string of encoded channel IDs for which the User Group uses as a default.',
          ),
        ),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('A short description of the User Group.')),
      ),
      handle: v.optional(
        v.pipe(
          v.string(),
          v.description('A mention handle. Must be unique among channels, users and User Groups.'),
        ),
      ),
      include_count: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Include the number of users in the User Group.'),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('A name for the User Group. Must be unique among User Groups.'),
        ),
      ),
      usergroup: v.pipe(v.string(), v.description('The encoded ID of the User Group to update.')),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
