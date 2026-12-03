import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DefsOkFalseSchema, DefsOkTrueSchema, DefsTeamSchema } from '../components'

export const migrationExchangeHandler = new Hono().get(
  '/migration.exchange',
  describeRoute({
    description: 'For Enterprise Grid workspaces, map local user IDs to global user IDs',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/migration.exchange',
    },
    operationId: 'migration_exchange',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  enterprise_id: 'E1KQTNXE1',
                  invalid_user_ids: ['U21ABZZXX'],
                  ok: true,
                  team_id: 'T1KR7PE1W',
                  user_id_map: {
                    U06UBSUN5: 'W06M56XJM',
                    U06UBSVB3: 'W06PUUDLY',
                    U06UBSVDX: 'W06PUUDMW',
                    U06UEB62U: 'W06PTT6GH',
                    W06UAZ65Q: 'W06UAZ65Q',
                  },
                },
              },
            },
            schema: resolver(
              v.pipe(
                v.looseObject({
                  enterprise_id: v.string(),
                  invalid_user_ids: v.optional(v.array(v.string())),
                  ok: DefsOkTrueSchema,
                  team_id: DefsTeamSchema,
                  user_id_map: v.optional(v.any()),
                }),
                v.description('Schema for successful response from migration.exchange method'),
              ),
            ),
          },
        },
        description: 'Typical success response when mappings exist for the specified user IDs',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'not_enterprise_team', ok: false } } },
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
                    'not_enterprise_team',
                    'too_many_users',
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
                v.description('Schema for error response from migration.exchange method'),
              ),
            ),
          },
        },
        description: 'Typical error response when there are no mappings to provide',
      },
    },
    security: [{ slackAuth: ['tokens.basic'] }],
    tags: ['migration'],
  }),
  validator(
    'query',
    v.object({
      token: v.string(),
      users: v.string(),
      team_id: v.optional(v.string()),
      to_old: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
