import { t, type UnwrapSchema } from 'elysia'

export const PermissionsModel = {
  GetPermissionParams: t.Object({
    id: t.String({ title: 'ID', description: 'Permission ID', writeOnly: true }),
  }),
} as const

export type PermissionsModel = {
  [k in keyof typeof PermissionsModel]: UnwrapSchema<(typeof PermissionsModel)[k]>
}
