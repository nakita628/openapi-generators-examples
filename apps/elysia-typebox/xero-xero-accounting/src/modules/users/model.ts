import { t, type UnwrapSchema } from 'elysia'

export const UsersModel = {
  getUsersQuery: t.Object({ where: t.Optional(t.String()), order: t.Optional(t.String()) }),
  getUsersHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'if-modified-since': t.Optional(t.Date()),
  }),
  getUserParams: t.Object({ UserID: t.String({ format: 'uuid' }) }),
  getUserHeaders: t.Object({ 'xero-tenant-id': t.String() }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
