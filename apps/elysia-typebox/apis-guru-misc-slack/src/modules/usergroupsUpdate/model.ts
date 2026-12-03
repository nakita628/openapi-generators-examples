import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsSubteamSchema } from '../../components/schemas'

export const UsergroupsUpdateModel = {
  usergroups_updateHeaders: t.Object({ token: t.String() }),
  usergroups_updateBody: t.Object({
    channels: t.Optional(
      t.String({
        description:
          'A comma separated string of encoded channel IDs for which the User Group uses as a default.',
      }),
    ),
    description: t.Optional(t.String({ description: 'A short description of the User Group.' })),
    handle: t.Optional(
      t.String({
        description: 'A mention handle. Must be unique among channels, users and User Groups.',
      }),
    ),
    include_count: t.Optional(
      t.BooleanString({ description: 'Include the number of users in the User Group.' }),
    ),
    name: t.Optional(
      t.String({ description: 'A name for the User Group. Must be unique among User Groups.' }),
    ),
    usergroup: t.String({ description: 'The encoded ID of the User Group to update.' }),
  }),
  usergroups_updateResponse200: t.Object(
    { ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema },
    {
      additionalProperties: false,
      title: 'usergroups.update schema',
      description: 'Schema for successful response from usergroups.update method',
    },
  ),
  usergroups_updateResponsedefault: t.Object(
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
      title: 'usergroups.update error schema',
      description: 'Schema for error response from usergroups.update method',
    },
  ),
} as const

export type UsergroupsUpdateModel = {
  [k in keyof typeof UsergroupsUpdateModel]: UnwrapSchema<(typeof UsergroupsUpdateModel)[k]>
}
