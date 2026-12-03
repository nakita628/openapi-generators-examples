import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsSubteamSchema } from '../components'

export const usergroupsCreateHandler = new Hono().post(
  '/usergroups.create',
  describeRoute({
    description: 'Create a User Group',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/usergroups.create',
    },
    operationId: 'usergroups_create',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              v.pipe(
                v.strictObject({ ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema }),
                v.description('Schema for successful response from usergroups.create method'),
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
                    'upgrade_required',
                    'fatal_error',
                  ]),
                  ok: DefsOkFalseSchema,
                }),
                v.description('Schema for error response from usergroups.create method'),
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
          v.description('Include the number of users in each User Group.'),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('A name for the User Group. Must be unique among User Groups.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
