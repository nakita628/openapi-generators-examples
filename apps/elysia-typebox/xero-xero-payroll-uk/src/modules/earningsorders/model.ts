import { t, type UnwrapSchema } from 'elysia'

export const EarningsordersModel = {
  getEarningsOrdersQuery: t.Object({ page: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
  getEarningsOrdersHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getEarningsOrderParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getEarningsOrderHeaders: t.Object({ 'xero-tenant-id': t.String() }),
} as const

export type EarningsordersModel = {
  [k in keyof typeof EarningsordersModel]: UnwrapSchema<(typeof EarningsordersModel)[k]>
}
