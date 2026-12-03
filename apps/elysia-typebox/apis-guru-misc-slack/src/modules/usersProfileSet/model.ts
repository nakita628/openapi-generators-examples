import { t, type UnwrapSchema } from 'elysia'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  ObjsUserProfileSchema,
} from '../../components/schemas'

export const UsersProfileSetModel = {
  users_profile_setHeaders: t.Object({ token: t.String() }),
  users_profile_setBody: t.Object({
    name: t.Optional(
      t.String({
        description: 'Name of a single key to set. Usable only if `profile` is not passed.',
      }),
    ),
    profile: t.Optional(
      t.String({
        description:
          'Collection of key:value pairs presented as a URL-encoded JSON hash. At most 50 fields may be set. Each field name is limited to 255 characters.',
      }),
    ),
    user: t.Optional(
      t.String({
        description:
          'ID of user to change. This argument may only be specified by team admins on paid teams.',
      }),
    ),
    value: t.Optional(
      t.String({
        description: 'Value to set a single key to. Usable only if `profile` is not passed.',
      }),
    ),
  }),
  users_profile_setResponse200: t.Object(
    {
      email_pending: t.Optional(t.String({ format: 'email' })),
      ok: DefsOkTrueSchema,
      profile: ObjsUserProfileSchema,
      username: t.String(),
    },
    {
      additionalProperties: false,
      title: 'users.profile.set schema',
      description: 'Schema for successful response from users.profile.set method',
    },
  ),
  users_profile_setResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      ok: DefsOkFalseSchema,
    },
    {
      additionalProperties: false,
      title: 'users.profile.set error schema',
      description: 'Schema for error response from users.profile.set method',
    },
  ),
} as const

export type UsersProfileSetModel = {
  [k in keyof typeof UsersProfileSetModel]: UnwrapSchema<(typeof UsersProfileSetModel)[k]>
}
