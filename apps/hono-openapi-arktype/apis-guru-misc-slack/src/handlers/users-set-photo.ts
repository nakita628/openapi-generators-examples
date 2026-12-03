import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({
                ok: DefsOkTrueSchema,
                profile: type({
                  avatar_hash: type('string').and(/^[0-9a-f]{12}$/),
                  image_1024: 'string.url',
                  image_192: 'string.url',
                  image_24: 'string.url',
                  image_32: 'string.url',
                  image_48: 'string.url',
                  image_512: 'string.url',
                  image_72: 'string.url',
                  image_original: 'string.url',
                  '+': 'reject',
                }),
                '+': 'reject',
              }).describe('Schema for successful response from users.setPhoto method'),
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
              type({
                'callstack?': type('string').describe(
                  'Note: PHP callstack is only visible in dev/qa',
                ),
                'debug_step?': type('string').describe('possibly DEV/QA only'),
                'dims?': type('string').describe('possibly DEV/QA only'),
                error: type.enumerated(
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
                ),
                ok: DefsOkFalseSchema,
                'time_ident?': type('number.integer').describe('possibly DEV/QA only'),
                '+': 'reject',
              }).describe('Schema for error response from users.setPhoto method'),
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
    type({
      'crop_w?': type('string').describe('Width/height of crop box (always square)'),
      'crop_x?': type('string').describe('X coordinate of top-left corner of crop box'),
      'crop_y?': type('string').describe('Y coordinate of top-left corner of crop box'),
      'image?': type('string').describe('File contents via `multipart/form-data`.'),
      token: type('string').describe('Authentication token. Requires scope: `users.profile:write`'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
