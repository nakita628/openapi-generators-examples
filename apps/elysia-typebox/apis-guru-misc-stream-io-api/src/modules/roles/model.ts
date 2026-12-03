import { t, type UnwrapSchema } from 'elysia'

export const RolesModel = {
  DeleteRoleParams: t.Object({
    name: t.String({ title: 'Name', description: 'Role name', writeOnly: true }),
  }),
} as const

export type RolesModel = { [k in keyof typeof RolesModel]: UnwrapSchema<(typeof RolesModel)[k]> }
