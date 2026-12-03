import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsSubteamSchema } from '../../components/schemas'

export const UsergroupsListModel = {
  usergroups_listQuery: t.Object({
    include_users: t.Optional(t.Boolean()),
    token: t.String(),
    include_count: t.Optional(t.Boolean()),
    include_disabled: t.Optional(t.Boolean()),
  }),
  usergroups_listResponse200: t.Object(
    { ok: DefsOkTrueSchema, usergroups: t.Array(ObjsSubteamSchema) },
    {
      additionalProperties: false,
      title: 'usergroups.list schema',
      description: 'Schema for successful response from usergroups.list method',
    },
  ),
  usergroups_listResponsedefault: t.Object(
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
      title: 'usergroups.list error schema',
      description: 'Schema for error response from usergroups.list method',
    },
  ),
} as const

export type UsergroupsListModel = {
  [k in keyof typeof UsergroupsListModel]: UnwrapSchema<(typeof UsergroupsListModel)[k]>
}
