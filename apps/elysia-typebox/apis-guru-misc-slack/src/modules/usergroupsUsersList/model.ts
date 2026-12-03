import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema, DefsUserIdSchema } from '../../components/schemas'

export const UsergroupsUsersListModel = {
  usergroups_users_listQuery: t.Object({
    token: t.String(),
    include_disabled: t.Optional(t.Boolean()),
    usergroup: t.String(),
  }),
  usergroups_users_listResponse200: t.Object(
    { ok: DefsOkTrueSchema, users: t.Array(DefsUserIdSchema) },
    {
      additionalProperties: false,
      title: 'usergroups.users.list schema',
      description: 'Schema for successful response from usergroups.users.list method',
    },
  ),
  usergroups_users_listResponsedefault: t.Object(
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
          'user_is_restricted',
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
          'upgrade_require',
          'fatal_error',
          'missing_charset',
          'superfluous_charset',
        ],
        { default: undefined },
      ),
      ok: DefsOkFalseSchema,
    },
    {
      additionalProperties: false,
      title: 'usergroups.users.list error schema',
      description: 'Schema for error response from usergroups.users.list method',
    },
  ),
} as const

export type UsergroupsUsersListModel = {
  [k in keyof typeof UsergroupsUsersListModel]: UnwrapSchema<(typeof UsergroupsUsersListModel)[k]>
}
