import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AppsPermissionsResourcesListModel = {
  apps_permissions_resources_listQuery: t.Object({
    token: t.String(),
    cursor: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  apps_permissions_resources_listResponse200: t.Object(
    {
      ok: DefsOkTrueSchema,
      resources: t.Array(
        t.Object({
          id: t.Optional(t.String({ title: 'An ID for a resource' })),
          type: t.Optional(t.String({ title: 'The type of resource the `id` corresponds to' })),
        }),
      ),
      response_metadata: t.Optional(
        t.Object({ next_cursor: t.String() }, { additionalProperties: false }),
      ),
    },
    {
      title: 'apps.permissions.resources.list success schema',
      description: 'Schema for successful response apps.permissions.resources.list method',
    },
  ),
  apps_permissions_resources_listResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'invalid_cursor',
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
      title: 'apps.permissions.resources.list error schema',
      description: 'Schema for error response from apps.permissions.resources.list method',
    },
  ),
} as const

export type AppsPermissionsResourcesListModel = {
  [k in keyof typeof AppsPermissionsResourcesListModel]: UnwrapSchema<
    (typeof AppsPermissionsResourcesListModel)[k]
  >
}
