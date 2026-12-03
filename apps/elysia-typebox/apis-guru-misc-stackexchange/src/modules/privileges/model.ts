import { t, type UnwrapSchema } from 'elysia'

export const PrivilegesModel = {
  getPrivilegesQuery: t.Object({
    pagesize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    filter: t.Optional(t.String()),
    callback: t.Optional(t.String()),
    site: t.String(),
  }),
} as const

export type PrivilegesModel = {
  [k in keyof typeof PrivilegesModel]: UnwrapSchema<(typeof PrivilegesModel)[k]>
}
