import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AppsPermissionsUsersListModel = {
  apps_permissions_users_listQuery: t.Object({
    token: t.String(),
    cursor: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  apps_permissions_users_listResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  apps_permissions_users_listResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type AppsPermissionsUsersListModel = {
  [k in keyof typeof AppsPermissionsUsersListModel]: UnwrapSchema<
    (typeof AppsPermissionsUsersListModel)[k]
  >
}
