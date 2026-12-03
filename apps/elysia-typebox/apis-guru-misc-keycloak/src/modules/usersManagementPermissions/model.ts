import { t, type UnwrapSchema } from 'elysia'

export const UsersManagementPermissionsModel = {
  getByRealmUsersManagementPermissionsParams: t.Object({ realm: t.String() }),
  putByRealmUsersManagementPermissionsParams: t.Object({ realm: t.String() }),
} as const

export type UsersManagementPermissionsModel = {
  [k in keyof typeof UsersManagementPermissionsModel]: UnwrapSchema<
    (typeof UsersManagementPermissionsModel)[k]
  >
}
