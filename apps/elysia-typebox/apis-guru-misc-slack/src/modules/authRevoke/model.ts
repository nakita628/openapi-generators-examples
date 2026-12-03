import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AuthRevokeModel = {
  auth_revokeQuery: t.Object({ token: t.String(), test: t.Optional(t.Boolean()) }),
  auth_revokeResponse200: t.Object(
    { ok: DefsOkTrueSchema, revoked: t.Boolean() },
    {
      additionalProperties: false,
      title: 'auth.revoke schema',
      description: 'Schema for successful response from auth.revoke method',
    },
  ),
  auth_revokeResponsedefault: t.Object(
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
      title: 'auth.revoke error schema',
      description: 'Schema for error response from auth.revoke method',
    },
  ),
} as const

export type AuthRevokeModel = {
  [k in keyof typeof AuthRevokeModel]: UnwrapSchema<(typeof AuthRevokeModel)[k]>
}
