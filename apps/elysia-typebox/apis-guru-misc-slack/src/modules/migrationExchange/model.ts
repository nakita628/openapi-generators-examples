import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema, DefsTeamSchema } from '../../components/schemas'

export const MigrationExchangeModel = {
  migration_exchangeQuery: t.Object({
    token: t.String(),
    users: t.String(),
    team_id: t.Optional(t.String()),
    to_old: t.Optional(t.Boolean()),
  }),
  migration_exchangeResponse200: t.Object(
    {
      enterprise_id: t.String({
        title: 'The enterprise grid organization ID containing the workspace/team.',
      }),
      invalid_user_ids: t.Optional(
        t.Array(t.String(), { title: 'A list of User IDs that cannot be mapped or found' }),
      ),
      ok: DefsOkTrueSchema,
      team_id: DefsTeamSchema,
      user_id_map: t.Optional(
        t.Object({}, { title: 'A mapping of provided user IDs with mapped user IDs' }),
      ),
    },
    {
      title: 'migration.exchange success schema',
      description: 'Schema for successful response from migration.exchange method',
    },
  ),
  migration_exchangeResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'not_enterprise_team',
          'too_many_users',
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
      title: 'migration.exchange error schema',
      description: 'Schema for error response from migration.exchange method',
    },
  ),
} as const

export type MigrationExchangeModel = {
  [k in keyof typeof MigrationExchangeModel]: UnwrapSchema<(typeof MigrationExchangeModel)[k]>
}
