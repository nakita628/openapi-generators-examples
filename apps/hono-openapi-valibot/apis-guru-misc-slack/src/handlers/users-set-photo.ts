import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const usersSetPhotoHandler = new Hono().post(
  '/users.setPhoto',
  describeRoute({
    description: 'Set the user profile photo',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/users.setPhoto',
    },
    operationId: 'users_setPhoto',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              v.pipe(
                v.strictObject({
                  ok: DefsOkTrueSchema,
                  profile: v.strictObject({
                    avatar_hash: v.pipe(v.string(), v.regex(/^[0-9a-f]{12}$/)),
                    image_1024: v.pipe(v.string(), v.url()),
                    image_192: v.pipe(v.string(), v.url()),
                    image_24: v.pipe(v.string(), v.url()),
                    image_32: v.pipe(v.string(), v.url()),
                    image_48: v.pipe(v.string(), v.url()),
                    image_512: v.pipe(v.string(), v.url()),
                    image_72: v.pipe(v.string(), v.url()),
                    image_original: v.pipe(v.string(), v.url()),
                  }),
                }),
                v.description('Schema for successful response from users.setPhoto method'),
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
                  debug_step: v.optional(v.pipe(v.string(), v.description('possibly DEV/QA only'))),
                  dims: v.optional(v.pipe(v.string(), v.description('possibly DEV/QA only'))),
                  error: v.picklist([
                    'bad_image',
                    'too_large',
                    'too_many_frames',
                    'not_found',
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
                  time_ident: v.optional(
                    v.pipe(v.pipe(v.number(), v.integer()), v.description('possibly DEV/QA only')),
                  ),
                }),
                v.description('Schema for error response from users.setPhoto method'),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['users.profile:write'] }],
    tags: ['users'],
  }),
  validator(
    'form',
    v.object({
      crop_w: v.optional(
        v.pipe(v.string(), v.description('Width/height of crop box (always square)')),
      ),
      crop_x: v.optional(
        v.pipe(v.string(), v.description('X coordinate of top-left corner of crop box')),
      ),
      crop_y: v.optional(
        v.pipe(v.string(), v.description('Y coordinate of top-left corner of crop box')),
      ),
      image: v.optional(
        v.pipe(v.string(), v.description('File contents via `multipart/form-data`.')),
      ),
      token: v.pipe(
        v.string(),
        v.description('Authentication token. Requires scope: `users.profile:write`'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
