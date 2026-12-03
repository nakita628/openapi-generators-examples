import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const UsersDeletephotoModel = {
  users_deletePhotoBody: t.Object({
    token: t.String({ description: 'Authentication token. Requires scope: `users.profile:write`' }),
  }),
  users_deletePhotoResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      additionalProperties: false,
      title: 'users.deletePhoto schema',
      description: 'Schema for successful response from users.deletePhoto method',
    },
  ),
  users_deletePhotoResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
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
    },
    {
      additionalProperties: false,
      title: 'users.deletePhoto error schema',
      description: 'Schema for error response from users.deletePhoto method',
    },
  ),
} as const

export type UsersDeletephotoModel = {
  [k in keyof typeof UsersDeletephotoModel]: UnwrapSchema<(typeof UsersDeletephotoModel)[k]>
}
