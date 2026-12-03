import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsUserSchema } from '../../components/schemas'

export const UsersInfoModel = {
  users_infoQuery: t.Object({
    token: t.String(),
    include_locale: t.Optional(t.Boolean()),
    user: t.Optional(t.String()),
  }),
  users_infoResponse200: t.Object(
    { ok: DefsOkTrueSchema, user: ObjsUserSchema },
    {
      title: 'users.info success schema',
      description: 'Schema for successful response from users.info method',
    },
  ),
  users_infoResponsedefault: t.Object(
    {
      callstack: t.Optional(t.String()),
      error: t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      ok: DefsOkFalseSchema,
    },
    {
      additionalProperties: false,
      title: 'users.info error schema',
      description: 'Schema for error response from users.info method',
    },
  ),
} as const

export type UsersInfoModel = {
  [k in keyof typeof UsersInfoModel]: UnwrapSchema<(typeof UsersInfoModel)[k]>
}
