import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsScopesSchema } from '../../components/schemas'

export const AppsPermissionsScopesListModel = {
  apps_permissions_scopes_listQuery: t.Object({ token: t.String() }),
  apps_permissions_scopes_listResponse200: t.Object(
    {
      ok: DefsOkTrueSchema,
      scopes: t.Object({
        app_home: t.Optional(ObjsScopesSchema),
        channel: t.Optional(ObjsScopesSchema),
        group: t.Optional(ObjsScopesSchema),
        im: t.Optional(ObjsScopesSchema),
        mpim: t.Optional(ObjsScopesSchema),
        team: t.Optional(ObjsScopesSchema),
        user: t.Optional(ObjsScopesSchema),
      }),
    },
    {
      title: 'api.permissions.scopes.list success schema',
      description: 'Schema for successful response api.permissions.scopes.list method',
    },
  ),
  apps_permissions_scopes_listResponsedefault: t.Object(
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
      title: 'apps.permissions.scopes.list error schema',
      description: 'Schema for error response from apps.permissions.scopes.list method',
    },
  ),
} as const

export type AppsPermissionsScopesListModel = {
  [k in keyof typeof AppsPermissionsScopesListModel]: UnwrapSchema<
    (typeof AppsPermissionsScopesListModel)[k]
  >
}
