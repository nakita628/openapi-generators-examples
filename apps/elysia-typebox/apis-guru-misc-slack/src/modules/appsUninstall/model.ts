import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AppsUninstallModel = {
  apps_uninstallQuery: t.Object({
    token: t.Optional(t.String()),
    client_id: t.Optional(t.String()),
    client_secret: t.Optional(t.String()),
  }),
  apps_uninstallResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      additionalProperties: false,
      title: 'apps.uninstall schema',
      description: 'Schema for successful response from apps.uninstall method',
    },
  ),
  apps_uninstallResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'invalid_client_id',
          'bad_client_secret',
          'client_id_token_mismatch',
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
      title: 'apps.uninstall error schema',
      description: 'Schema for error response from apps.uninstall method',
    },
  ),
} as const

export type AppsUninstallModel = {
  [k in keyof typeof AppsUninstallModel]: UnwrapSchema<(typeof AppsUninstallModel)[k]>
}
