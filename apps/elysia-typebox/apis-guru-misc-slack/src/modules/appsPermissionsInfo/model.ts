import { t, type UnwrapSchema } from 'elysia'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  ObjsResourcesSchema,
  ObjsScopesSchema,
} from '../../components/schemas'

export const AppsPermissionsInfoModel = {
  apps_permissions_infoQuery: t.Object({ token: t.Optional(t.String()) }),
  apps_permissions_infoResponse200: t.Object(
    {
      info: t.Object({
        app_home: t.Object({
          resources: t.Optional(ObjsResourcesSchema),
          scopes: t.Optional(ObjsScopesSchema),
        }),
        channel: t.Object({
          resources: t.Optional(ObjsResourcesSchema),
          scopes: t.Optional(ObjsScopesSchema),
        }),
        group: t.Object({
          resources: t.Optional(ObjsResourcesSchema),
          scopes: t.Optional(ObjsScopesSchema),
        }),
        im: t.Object({
          resources: t.Optional(ObjsResourcesSchema),
          scopes: t.Optional(ObjsScopesSchema),
        }),
        mpim: t.Object({
          resources: t.Optional(ObjsResourcesSchema),
          scopes: t.Optional(ObjsScopesSchema),
        }),
        team: t.Object({ resources: ObjsResourcesSchema, scopes: ObjsScopesSchema }),
      }),
      ok: DefsOkTrueSchema,
    },
    {
      additionalProperties: false,
      title: 'apps.permissions.info schema',
      description: 'Schema for successful response from apps.permissions.info method',
    },
  ),
  apps_permissions_infoResponsedefault: t.Object(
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
      title: 'apps.permissions.info error schema',
      description: 'Schema for error response from apps.permissions.info method',
    },
  ),
} as const

export type AppsPermissionsInfoModel = {
  [k in keyof typeof AppsPermissionsInfoModel]: UnwrapSchema<(typeof AppsPermissionsInfoModel)[k]>
}
