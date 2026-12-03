import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const UsersSetphotoModel = {
  users_setPhotoBody: t.Object({
    crop_w: t.Optional(t.String({ description: 'Width/height of crop box (always square)' })),
    crop_x: t.Optional(t.String({ description: 'X coordinate of top-left corner of crop box' })),
    crop_y: t.Optional(t.String({ description: 'Y coordinate of top-left corner of crop box' })),
    image: t.Optional(t.String({ description: 'File contents via `multipart/form-data`.' })),
    token: t.String({ description: 'Authentication token. Requires scope: `users.profile:write`' }),
  }),
  users_setPhotoResponse200: t.Object(
    {
      ok: DefsOkTrueSchema,
      profile: t.Object(
        {
          avatar_hash: t.String({ pattern: '^[0-9a-f]{12}$' }),
          image_1024: t.String({ format: 'uri' }),
          image_192: t.String({ format: 'uri' }),
          image_24: t.String({ format: 'uri' }),
          image_32: t.String({ format: 'uri' }),
          image_48: t.String({ format: 'uri' }),
          image_512: t.String({ format: 'uri' }),
          image_72: t.String({ format: 'uri' }),
          image_original: t.String({ format: 'uri' }),
        },
        { additionalProperties: false },
      ),
    },
    {
      additionalProperties: false,
      title: 'users.setPhoto schema',
      description: 'Schema for successful response from users.setPhoto method',
    },
  ),
  users_setPhotoResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      debug_step: t.Optional(t.String({ description: 'possibly DEV/QA only' })),
      dims: t.Optional(t.String({ description: 'possibly DEV/QA only' })),
      error: t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      ok: DefsOkFalseSchema,
      time_ident: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'possibly DEV/QA only' }),
      ),
    },
    {
      additionalProperties: false,
      title: 'users.setPhoto error schema',
      description: 'Schema for error response from users.setPhoto method',
    },
  ),
} as const

export type UsersSetphotoModel = {
  [k in keyof typeof UsersSetphotoModel]: UnwrapSchema<(typeof UsersSetphotoModel)[k]>
}
