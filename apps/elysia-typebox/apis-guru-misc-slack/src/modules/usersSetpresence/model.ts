import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const UsersSetpresenceModel = {
  users_setPresenceHeaders: t.Object({ token: t.String() }),
  users_setPresenceBody: t.Object({
    presence: t.String({ description: 'Either `auto` or `away`' }),
  }),
  users_setPresenceResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      additionalProperties: false,
      title: 'users.setPresence schema',
      description: 'Schema for successful response from users.setPresence method',
    },
  ),
  users_setPresenceResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'invalid_presence',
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
      title: 'users.setPresence error schema',
      description: 'Schema for error response from users.setPresence method',
    },
  ),
} as const

export type UsersSetpresenceModel = {
  [k in keyof typeof UsersSetpresenceModel]: UnwrapSchema<(typeof UsersSetpresenceModel)[k]>
}
