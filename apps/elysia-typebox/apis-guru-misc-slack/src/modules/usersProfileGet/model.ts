import { t, type UnwrapSchema } from 'elysia'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  ObjsUserProfileSchema,
} from '../../components/schemas'

export const UsersProfileGetModel = {
  users_profile_getQuery: t.Object({
    token: t.String(),
    include_labels: t.Optional(t.Boolean()),
    user: t.Optional(t.String()),
  }),
  users_profile_getResponse200: t.Object(
    { ok: DefsOkTrueSchema, profile: ObjsUserProfileSchema },
    {
      additionalProperties: false,
      title: 'users.profile.get schema',
      description: 'Schema for successful response from users.profile.get method',
    },
  ),
  users_profile_getResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      ok: DefsOkFalseSchema,
    },
    {
      additionalProperties: false,
      title: 'users.profile.get error schema',
      description: 'Schema for error response from users.profile.get method',
    },
  ),
} as const

export type UsersProfileGetModel = {
  [k in keyof typeof UsersProfileGetModel]: UnwrapSchema<(typeof UsersProfileGetModel)[k]>
}
