import { t, type UnwrapSchema } from 'elysia'

export const InvoicingModel = {
  getInvoicingQuery: t.Object({
    min_date: t.Optional(t.Date()),
    max_date: t.Optional(t.Date()),
    users_synced: t.Optional(t.String()),
    users_bank: t.Optional(t.String()),
    users_bill: t.Optional(t.String()),
    accounts_synced: t.Optional(t.String()),
    subscriptions_synced: t.Optional(t.String()),
    connections_synced: t.Optional(t.String()),
    connections_account: t.Optional(t.String()),
    transfers_synced: t.Optional(t.String()),
    payments_synced: t.Optional(t.String()),
    all: t.Optional(t.String()),
    detail: t.Optional(t.String()),
  }),
} as const

export type InvoicingModel = {
  [k in keyof typeof InvoicingModel]: UnwrapSchema<(typeof InvoicingModel)[k]>
}
