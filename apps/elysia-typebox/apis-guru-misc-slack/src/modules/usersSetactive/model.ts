import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const UsersSetactiveModel = {
  users_setActiveHeaders: t.Object({ token: t.String() }),
  users_setActiveResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      additionalProperties: false,
      title: 'users.setActive schema',
      description: 'Schema for successful response from users.setActive method',
    },
  ),
  users_setActiveResponsedefault: t.Object(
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
          'ekm_access_denied',
          'missing_scope',
          'invalid_arguments',
          'invalid_arg_name',
          'invalid_charset',
          'invalid_form_data',
          'invalid_post_type',
          'missing_post_type',
          'team_added_to_org',
          'request_timeout',
          'fatal_error',
          'internal_error',
        ],
        { default: undefined },
      ),
      ok: DefsOkFalseSchema,
    },
    {
      additionalProperties: false,
      title: 'users.setActive error schema',
      description: 'Schema for error response from users.setActive method',
    },
  ),
} as const

export type UsersSetactiveModel = {
  [k in keyof typeof UsersSetactiveModel]: UnwrapSchema<(typeof UsersSetactiveModel)[k]>
}
