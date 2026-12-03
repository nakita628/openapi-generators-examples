import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsUserProfileSchema } from '../components'

export const usersProfileSetHandler = new Hono().post(
  '/users.profile.set',
  describeRoute({
    description: 'Set the profile information for a user.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/users.profile.set',
    },
    operationId: 'users_profile_set',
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
              v.pipe(
                v.strictObject({
                  email_pending: v.optional(v.pipe(v.string(), v.email())),
                  ok: DefsOkTrueSchema,
                  profile: ObjsUserProfileSchema,
                  username: v.string(),
                }),
                v.description('Schema for successful response from users.profile.set method'),
              ),
            ),
          },
        },
        description: 'Typical success response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'invalid_profile', ok: false } } },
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
                    'reserved_name',
                    'invalid_profile',
                    'profile_set_failed',
                    'not_admin',
                    'not_app_admin',
                    'cannot_update_admin_user',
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
                v.description('Schema for error response from users.profile.set method'),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['users.profile:write'] }],
    tags: ['users.profile', 'users'],
  }),
  validator('header', v.object({ token: v.string() })),
  validator(
    'form',
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('Name of a single key to set. Usable only if `profile` is not passed.'),
        ),
        profile: v.pipe(
          v.string(),
          v.description(
            'Collection of key:value pairs presented as a URL-encoded JSON hash. At most 50 fields may be set. Each field name is limited to 255 characters.',
          ),
        ),
        user: v.pipe(
          v.string(),
          v.description(
            'ID of user to change. This argument may only be specified by team admins on paid teams.',
          ),
        ),
        value: v.pipe(
          v.string(),
          v.description('Value to set a single key to. Usable only if `profile` is not passed.'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
