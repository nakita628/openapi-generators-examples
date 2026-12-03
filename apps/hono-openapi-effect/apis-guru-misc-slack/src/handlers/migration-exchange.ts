import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  enterprise_id: Schema.String,
                  invalid_user_ids: Schema.optionalKey(Schema.Array(Schema.String)),
                  ok: DefsOkTrueSchema,
                  team_id: DefsTeamSchema,
                  user_id_map: Schema.optionalKey(Schema.Unknown),
                }).annotate({
                  description: 'Schema for successful response from migration.exchange method',
                }),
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
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    callstack: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Note: PHP callstack is only visible in dev/qa',
                      }),
                    ),
                    error: Schema.Literals([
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
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['callstack', 'error', 'ok'].includes(key)),
                    ),
                  )
                  .annotate({
                    description: 'Schema for error response from migration.exchange method',
                  }),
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        token: Schema.String,
        users: Schema.String,
        team_id: Schema.optionalKey(Schema.String),
        to_old: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
