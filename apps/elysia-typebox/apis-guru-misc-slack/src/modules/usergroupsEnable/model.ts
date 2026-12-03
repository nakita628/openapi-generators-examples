import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsSubteamSchema } from '../../components/schemas'

export const UsergroupsEnableModel = {
  usergroups_enableHeaders: t.Object({ token: t.String() }),
  usergroups_enableBody: t.Object({
    include_count: t.Optional(
      t.BooleanString({ description: 'Include the number of users in the User Group.' }),
    ),
    usergroup: t.String({ description: 'The encoded ID of the User Group to enable.' }),
  }),
  usergroups_enableResponse200: t.Object(
    { ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema },
    {
      additionalProperties: false,
      title: 'usergroups.enable schema',
      description: 'Schema for successful response from usergroups.enable method',
    },
  ),
  usergroups_enableResponsedefault: t.Object(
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
      title: 'usergroups.enable error schema',
      description: 'Schema for error response from usergroups.enable method',
    },
  ),
} as const

export type UsergroupsEnableModel = {
  [k in keyof typeof UsergroupsEnableModel]: UnwrapSchema<(typeof UsergroupsEnableModel)[k]>
}
