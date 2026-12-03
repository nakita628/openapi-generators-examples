import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsUserSchema } from '../components'

export const usersInfoHandler = new Hono().get(
  '/users.info',
  describeRoute({
    description: 'Gets information about a user.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/users.info',
    },
    operationId: 'users_info',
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
                      image_original: 'https://.../avatar/e3b51ca72dee4ef87916ae2b9240df50.jpg',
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
              v.pipe(
                v.looseObject({ ok: DefsOkTrueSchema, user: ObjsUserSchema }),
                v.description('Schema for successful response from users.info method'),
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
              v.pipe(
                v.strictObject({
                  callstack: v.optional(v.string()),
                  error: v.picklist([
                    'user_not_found',
                    'user_not_visible',
                    'not_authed',
                    'invalid_auth',
                    'account_inactive',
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
                  ]),
                  ok: DefsOkFalseSchema,
                }),
                v.description('Schema for error response from users.info method'),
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
    v.object({
      token: v.string(),
      include_locale: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      user: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
