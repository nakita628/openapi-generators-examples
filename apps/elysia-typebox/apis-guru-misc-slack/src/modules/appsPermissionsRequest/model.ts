import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AppsPermissionsRequestModel = {
  apps_permissions_requestQuery: t.Object({
    token: t.String(),
    scopes: t.String(),
    trigger_id: t.String(),
  }),
  apps_permissions_requestResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      additionalProperties: false,
      title: 'apps.permissions.request schema',
      description: 'Schema for successful response from apps.permissions.request method',
    },
  ),
  apps_permissions_requestResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'invalid_trigger',
          'trigger_exchanged',
          'invalid_scope',
          'invalid_user',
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
      title: 'apps.permissions.request error schema',
      description: 'Schema for error response from apps.permissions.request method',
    },
  ),
} as const

export type AppsPermissionsRequestModel = {
  [k in keyof typeof AppsPermissionsRequestModel]: UnwrapSchema<
    (typeof AppsPermissionsRequestModel)[k]
  >
}
