import { t, type UnwrapSchema } from 'elysia'
import {
  DefsAppIdSchema,
  DefsChannelSchema,
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsUserIdSchema,
  ObjsPagingSchema,
} from '../../components/schemas'

export const TeamIntegrationlogsModel = {
  team_integrationLogsQuery: t.Object({
    token: t.String(),
    app_id: t.Optional(t.String()),
    change_type: t.Optional(t.String()),
    count: t.Optional(t.String()),
    page: t.Optional(t.String()),
    service_id: t.Optional(t.String()),
    user: t.Optional(t.String()),
  }),
  team_integrationLogsResponse200: t.Object(
    {
      logs: t.Array(
        t.Object(
          {
            admin_app_id: t.Optional(DefsAppIdSchema),
            app_id: DefsAppIdSchema,
            app_type: t.String(),
            change_type: t.String(),
            channel: t.Optional(DefsChannelSchema),
            date: t.String(),
            scope: t.String(),
            service_id: t.Optional(t.String()),
            service_type: t.Optional(t.String()),
            user_id: DefsUserIdSchema,
            user_name: t.String(),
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
      title: 'team.integrationLogs schema',
      description: 'Schema for successful response from team.integrationLogs method',
    },
  ),
  team_integrationLogsResponsedefault: t.Object(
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
      title: 'team.integrationLogs error schema',
      description: 'Schema for error response from team.integrationLogs method',
    },
  ),
} as const

export type TeamIntegrationlogsModel = {
  [k in keyof typeof TeamIntegrationlogsModel]: UnwrapSchema<(typeof TeamIntegrationlogsModel)[k]>
}
