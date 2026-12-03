import { t, type UnwrapSchema } from 'elysia'

export const PayitemsModel = {
  getPayItemsQuery: t.Object({
    where: t.Optional(t.String()),
    order: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getPayItemsHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'if-modified-since': t.Optional(t.Date()),
  }),
  createPayItemHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
} as const

export type PayitemsModel = {
  [k in keyof typeof PayitemsModel]: UnwrapSchema<(typeof PayitemsModel)[k]>
}
