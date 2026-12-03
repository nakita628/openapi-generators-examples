import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsSubteamSchema } from '../../components/schemas'

export const UsergroupsDisableModel = {
  usergroups_disableHeaders: t.Object({ token: t.String() }),
  usergroups_disableBody: t.Object({
    include_count: t.Optional(
      t.BooleanString({ description: 'Include the number of users in the User Group.' }),
    ),
    usergroup: t.String({ description: 'The encoded ID of the User Group to disable.' }),
  }),
  usergroups_disableResponse200: t.Object(
    { ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema },
    {
      additionalProperties: false,
      title: 'usergroups.disable schema',
      description: 'Schema for successful response from usergroups.disable method',
    },
  ),
  usergroups_disableResponsedefault: t.Object(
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
          'upgrade_required',
          'fatal_error',
        ],
        { default: undefined },
      ),
      ok: DefsOkFalseSchema,
    },
    {
      additionalProperties: false,
      title: 'usergroups.disable error schema',
      description: 'Schema for error response from usergroups.disable method',
    },
  ),
} as const

export type UsergroupsDisableModel = {
  [k in keyof typeof UsergroupsDisableModel]: UnwrapSchema<(typeof UsergroupsDisableModel)[k]>
}
