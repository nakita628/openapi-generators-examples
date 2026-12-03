import { t, type UnwrapSchema } from 'elysia'

export const AdminModel = {
  reloadAppResponse200: t.Object({ data: t.Optional(t.Boolean()) }),
} as const

export type AdminModel = { [k in keyof typeof AdminModel]: UnwrapSchema<(typeof AdminModel)[k]> }
