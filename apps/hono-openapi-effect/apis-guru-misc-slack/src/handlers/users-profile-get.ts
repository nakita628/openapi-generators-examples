import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsUserProfileSchema } from '../components'

export const usersProfileGetHandler = new Hono().get(
  '/users.profile.get',
  describeRoute({
    description: "Retrieves a user's profile information.",
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/users.profile.get',
    },
    operationId: 'users_profile_get',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  ok: true,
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
                    image_original: 'https://.../avatar/e3b51ca72dee4ef87916ae2b9240df50.jpg',
                    real_name: 'Egon Spengler',
                    real_name_normalized: 'Egon Spengler',
                    status_emoji: ':books:',
                    status_expiration: 0,
                    status_text: 'Print is dead',
                    team: 'T012AB3C4',
                  },
                },
              },
            },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({ ok: DefsOkTrueSchema, profile: ObjsUserProfileSchema }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['ok', 'profile'].includes(key)),
                    ),
                  )
                  .annotate({
                    description: 'Schema for successful response from users.profile.get method',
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
            examples: { response: { value: { error: 'user_not_found', ok: false } } },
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
                      'user_not_found',
                      'not_authed',
                      'invalid_auth',
                      'account_inactive',
                      'token_revoked',
                      'no_permission',
                      'org_login_required',
                      'user_is_bot',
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
                    description: 'Schema for error response from users.profile.get method',
                  }),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['users.profile:read'] }],
    tags: ['users.profile', 'users'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        token: Schema.String,
        include_labels: Schema.optionalKey(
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
        user: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
