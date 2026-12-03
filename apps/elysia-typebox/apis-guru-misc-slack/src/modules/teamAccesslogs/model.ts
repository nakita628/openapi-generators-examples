import { t, type UnwrapSchema } from 'elysia'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsUserIdSchema,
  ObjsPagingSchema,
} from '../../components/schemas'

export const TeamAccesslogsModel = {
  team_accessLogsQuery: t.Object({
    token: t.String(),
    before: t.Optional(t.String()),
    count: t.Optional(t.String()),
    page: t.Optional(t.String()),
  }),
  team_accessLogsResponse200: t.Object(
    {
      logins: t.Array(
        t.Object(
          {
            count: t.Integer({ maximum: 9007199254740991 }),
            country: t.Union([t.String(), t.Null()]),
            date_first: t.Integer({ maximum: 9007199254740991 }),
            date_last: t.Integer({ maximum: 9007199254740991 }),
            ip: t.Union([t.String(), t.Null()]),
            isp: t.Union([t.String(), t.Null()]),
            region: t.Union([t.String(), t.Null()]),
            user_agent: t.String(),
            user_id: DefsUserIdSchema,
            username: t.String(),
          },
          { additionalProperties: false },
        ),
        { minItems: 1, uniqueItems: true },
      ),
      ok: DefsOkTrueSchema,
      paging: ObjsPagingSchema,
    },
    {
      additionalProperties: false,
      title: 'team.accessLogs schema',
      description: 'Schema for successful response from team.accessLogs method',
    },
  ),
  team_accessLogsResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'paid_only',
          'over_pagination_limit',
          'not_authed',
          'invalid_auth',
          'account_inactive',
          'token_revoked',
          'no_permission',
          'org_login_required',
          'user_is_bot',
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
      title: 'team.accessLogs error schema',
      description: 'Schema for error response from team.accessLogs method',
    },
  ),
} as const

export type TeamAccesslogsModel = {
  [k in keyof typeof TeamAccesslogsModel]: UnwrapSchema<(typeof TeamAccesslogsModel)[k]>
}
