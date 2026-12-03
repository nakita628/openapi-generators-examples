import { t, type UnwrapSchema } from 'elysia'
import {
  DefsBotIdSchema,
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsTeamSchema,
  DefsUserIdSchema,
} from '../../components/schemas'

export const AuthTestModel = {
  auth_testHeaders: t.Object({ token: t.String() }),
  auth_testResponse200: t.Object(
    {
      bot_id: t.Optional(DefsBotIdSchema),
      is_enterprise_install: t.Optional(t.Boolean()),
      ok: DefsOkTrueSchema,
      team: t.String(),
      team_id: DefsTeamSchema,
      url: t.String(),
      user: t.String(),
      user_id: DefsUserIdSchema,
    },
    {
      additionalProperties: false,
      title: 'auth.test success schema',
      description: 'Schema for successful response auth.test method',
    },
  ),
  auth_testResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'not_authed',
          'invalid_auth',
          'token_revoked',
          'account_inactive',
          'invalid_arg_name',
          'invalid_array_arg',
          'invalid_charset',
          'invalid_form_data',
          'invalid_post_type',
          'missing_post_type',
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
      title: 'auth.test error schema',
      description: 'Schema for error response auth.test method',
    },
  ),
} as const

export type AuthTestModel = {
  [k in keyof typeof AuthTestModel]: UnwrapSchema<(typeof AuthTestModel)[k]>
}
