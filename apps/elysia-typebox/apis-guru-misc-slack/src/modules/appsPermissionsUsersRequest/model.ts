import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AppsPermissionsUsersRequestModel = {
  apps_permissions_users_requestQuery: t.Object({
    token: t.String(),
    scopes: t.String(),
    trigger_id: t.String(),
    user: t.String(),
  }),
  apps_permissions_users_requestResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  apps_permissions_users_requestResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type AppsPermissionsUsersRequestModel = {
  [k in keyof typeof AppsPermissionsUsersRequestModel]: UnwrapSchema<
    (typeof AppsPermissionsUsersRequestModel)[k]
  >
}
