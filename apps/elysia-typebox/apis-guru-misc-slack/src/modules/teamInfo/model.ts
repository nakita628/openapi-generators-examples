import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsTeamSchema } from '../../components/schemas'

export const TeamInfoModel = {
  team_infoQuery: t.Object({ token: t.String(), team: t.Optional(t.String()) }),
  team_infoResponse200: t.Object(
    { ok: DefsOkTrueSchema, team: ObjsTeamSchema },
    {
      additionalProperties: false,
      title: 'team.info schema',
      description: 'Schema for successful response from team.info method',
    },
  ),
  team_infoResponsedefault: t.Object(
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
      title: 'team.info error schema',
      description: 'Schema for error response from team.info method',
    },
  ),
} as const

export type TeamInfoModel = {
  [k in keyof typeof TeamInfoModel]: UnwrapSchema<(typeof TeamInfoModel)[k]>
}
