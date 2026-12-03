import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsUserSchema } from '../components'

export const usersLookupByEmailHandler = new Hono().get(
  '/users.lookupByEmail',
  describeRoute({
    description: 'Find a user with an email address.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/users.lookupByEmail',
    },
    operationId: 'users_lookupByEmail',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  ok: true,
                  user: {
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
                    real_name: 'Egon Spengler',
                    team_id: 'T012AB3C4',
                    tz: 'America/Los_Angeles',
                    tz_label: 'Pacific Daylight Time',
                    tz_offset: -25200,
                    updated: 1502138686,
                  },
                },
              },
            },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({ ok: DefsOkTrueSchema, user: ObjsUserSchema }).annotate({
                  description: 'Schema for successful response from users.lookupByEmail method',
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
            examples: { response: { value: { error: 'users_not_found', ok: false } } },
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
                      'users_not_found',
                      'enterprise_is_restricted',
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
                  .annotate({
                    description: 'Schema for error response from users.lookupByEmail method',
                  }),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['users:read.email'] }],
    tags: ['users'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String, email: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
