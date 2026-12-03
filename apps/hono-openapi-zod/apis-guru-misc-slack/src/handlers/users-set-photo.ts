import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z
                .strictObject({
                  ok: DefsOkTrueSchema,
                  profile: z.strictObject({
                    avatar_hash: z.string().regex(/^[0-9a-f]{12}$/),
                    image_1024: z.url(),
                    image_192: z.url(),
                    image_24: z.url(),
                    image_32: z.url(),
                    image_48: z.url(),
                    image_512: z.url(),
                    image_72: z.url(),
                    image_original: z.url(),
                  }),
                })
                .meta({ description: 'Schema for successful response from users.setPhoto method' }),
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
              z
                .strictObject({
                  callstack: z
                    .string()
                    .meta({ description: 'Note: PHP callstack is only visible in dev/qa' })
                    .exactOptional(),
                  debug_step: z
                    .string()
                    .meta({ description: 'possibly DEV/QA only' })
                    .exactOptional(),
                  dims: z.string().meta({ description: 'possibly DEV/QA only' }).exactOptional(),
                  error: z.enum([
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
                  time_ident: z.int().meta({ description: 'possibly DEV/QA only' }).exactOptional(),
                })
                .meta({ description: 'Schema for error response from users.setPhoto method' }),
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
    z.object({
      crop_w: z
        .string()
        .meta({ description: 'Width/height of crop box (always square)' })
        .exactOptional(),
      crop_x: z
        .string()
        .meta({ description: 'X coordinate of top-left corner of crop box' })
        .exactOptional(),
      crop_y: z
        .string()
        .meta({ description: 'Y coordinate of top-left corner of crop box' })
        .exactOptional(),
      image: z
        .string()
        .meta({ description: 'File contents via `multipart/form-data`.' })
        .exactOptional(),
      token: z
        .string()
        .meta({ description: 'Authentication token. Requires scope: `users.profile:write`' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
