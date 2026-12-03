import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  ObjsResponseMetadataSchema,
  ObjsUserSchema,
} from '../components'

export const usersListHandler = new Hono().get(
  '/users.list',
  describeRoute({
    description: 'Lists all users in a Slack team.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/users.list',
    },
    operationId: 'users_list',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  cache_ts: 1498777272,
                  members: [
                    {
                      color: '9f69e7',
                      deleted: false,
                      has_2fa: false,
                      id: 'W012A3CDE',
                      is_admin: true,
                      is_app_user: false,
                      is_bot: false,
                      is_owner: false,
                      is_primary_owner: false,
                      is_restricted: false,
                      is_ultra_restricted: false,
                      name: 'spengler',
                      profile: {
                        avatar_hash: 'ge3b51ca72de',
                        display_name: 'spengler',
                        display_name_normalized: 'spengler',
                        email: 'spengler@ghostbusters.example.com',
                        image_192: 'https://.../avatar/e3b51ca72dee4ef87916ae2b9240df50.jpg',
                        image_24: 'https://.../avatar/e3b51ca72dee4ef87916ae2b9240df50.jpg',
                        image_32: 'https://.../avatar/e3b51ca72dee4ef87916ae2b9240df50.jpg',
                        image_48: 'https://.../avatar/e3b51ca72dee4ef87916ae2b9240df50.jpg',
                        image_512: 'https://.../avatar/e3b51ca72dee4ef87916ae2b9240df50.jpg',
                        image_72: 'https://.../avatar/e3b51ca72dee4ef87916ae2b9240df50.jpg',
                        real_name: 'Egon Spengler',
                        real_name_normalized: 'Egon Spengler',
                        status_emoji: ':books:',
                        status_text: 'Print is dead',
                        team: 'T012AB3C4',
                      },
                      real_name: 'spengler',
                      team_id: 'T012AB3C4',
                      tz: 'America/Los_Angeles',
                      tz_label: 'Pacific Daylight Time',
                      tz_offset: -25200,
                      updated: 1502138686,
                    },
                    {
                      color: '9f69e7',
                      deleted: false,
                      has_2fa: false,
                      id: 'W07QCRPA4',
                      is_admin: true,
                      is_bot: false,
                      is_owner: false,
                      is_primary_owner: false,
                      is_restricted: false,
                      is_ultra_restricted: false,
                      name: 'glinda',
                      profile: {
                        avatar_hash: '8fbdd10b41c6',
                        display_name: 'Glinda the Fairly Good',
                        display_name_normalized: 'Glinda the Fairly Good',
                        email: 'glenda@south.oz.coven',
                        first_name: 'Glinda',
                        image_1024: 'https://a.slack-edge.com...png',
                        image_192: 'https://a.slack-edge.com...png',
                        image_24: 'https://a.slack-edge.com...png',
                        image_32: 'https://a.slack-edge.com...png',
                        image_48: 'https://a.slack-edge.com...png',
                        image_512: 'https://a.slack-edge.com...png',
                        image_72: 'https://a.slack-edge.com...png',
                        image_original: 'https://a.slack-edge.com...png',
                        last_name: 'Southgood',
                        phone: '',
                        real_name: 'Glinda Southgood',
                        real_name_normalized: 'Glinda Southgood',
                        skype: '',
                        title: 'Glinda the Good',
                      },
                      real_name: 'Glinda Southgood',
                      team_id: 'T0G9PQBBK',
                      tz: 'America/Los_Angeles',
                      tz_label: 'Pacific Daylight Time',
                      tz_offset: -25200,
                      updated: 1480527098,
                    },
                  ],
                  ok: true,
                  response_metadata: { next_cursor: 'dXNlcjpVMEc5V0ZYTlo=' },
                },
              },
            },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    cache_ts: Schema.Number.check(Schema.isInt()),
                    members: Schema.Array(ObjsUserSchema).check(
                      Schema.isMinLength(1),
                      Schema.isUnique(),
                    ),
                    ok: DefsOkTrueSchema,
                    response_metadata: Schema.optionalKey(ObjsResponseMetadataSchema),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['cache_ts', 'members', 'ok', 'response_metadata'].includes(key),
                      ),
                    ),
                  )
                  .annotate({
                    description: 'Schema for successful response from users.list method',
                  }),
              ),
            ),
          },
        },
        description: 'Typical success response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'invalid_cursor', ok: false } } },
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
                      'limit_required',
                      'invalid_cursor',
                      'not_authed',
                      'invalid_auth',
                      'account_inactive',
                      'no_permission',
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
                  .annotate({ description: 'Schema for error response from users.list method' }),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['users:read'] }],
    tags: ['users'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        token: Schema.optionalKey(Schema.String),
        limit: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        cursor: Schema.optionalKey(Schema.String),
        include_locale: Schema.optionalKey(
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
