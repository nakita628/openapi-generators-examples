import { t, type UnwrapSchema } from 'elysia'

export const PermissionsModel = {
  getUserPermissionsParams: t.Object({
    userId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type PermissionsModel = {
  [k in keyof typeof PermissionsModel]: UnwrapSchema<(typeof PermissionsModel)[k]>
}
