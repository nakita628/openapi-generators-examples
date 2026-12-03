import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsSubteamSchema } from '../../components/schemas'

export const UsergroupsUsersUpdateModel = {
  usergroups_users_updateHeaders: t.Object({ token: t.String() }),
  usergroups_users_updateBody: t.Object({
    include_count: t.Optional(
      t.BooleanString({ description: 'Include the number of users in the User Group.' }),
    ),
    usergroup: t.String({ description: 'The encoded ID of the User Group to update.' }),
    users: t.String({
      description:
        'A comma separated string of encoded user IDs that represent the entire list of users for the User Group.',
    }),
  }),
  usergroups_users_updateResponse200: t.Object(
    { ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema },
    {
      additionalProperties: false,
      title: 'usergroups.users.update schema',
      description: 'Schema for successful response from usergroups.users.update method',
    },
  ),
  usergroups_users_updateResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'permission_denied',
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
      title: 'usergroups.users.update error schema',
      description: 'Schema for error response from usergroups.users.update method',
    },
  ),
} as const

export type UsergroupsUsersUpdateModel = {
  [k in keyof typeof UsergroupsUsersUpdateModel]: UnwrapSchema<
    (typeof UsergroupsUsersUpdateModel)[k]
  >
}
