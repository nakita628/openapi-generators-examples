import { t, type UnwrapSchema } from 'elysia'

export const PaymentsModel = {
  getPaymentsQuery: t.Object({
    where: t.Optional(t.String()),
    order: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getPaymentsHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'if-modified-since': t.Optional(t.Date()),
  }),
  createPaymentsQuery: t.Object({ summarizeErrors: t.Optional(t.Boolean({ default: false })) }),
  createPaymentsHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  createPaymentHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getPaymentParams: t.Object({ PaymentID: t.String({ format: 'uuid' }) }),
  getPaymentHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  deletePaymentParams: t.Object({ PaymentID: t.String({ format: 'uuid' }) }),
  deletePaymentHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getPaymentHistoryParams: t.Object({ PaymentID: t.String({ format: 'uuid' }) }),
  getPaymentHistoryHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createPaymentHistoryParams: t.Object({ PaymentID: t.String({ format: 'uuid' }) }),
  createPaymentHistoryHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
} as const

export type PaymentsModel = {
  [k in keyof typeof PaymentsModel]: UnwrapSchema<(typeof PaymentsModel)[k]>
}
