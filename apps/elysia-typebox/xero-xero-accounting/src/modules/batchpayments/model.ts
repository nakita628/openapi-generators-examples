import { t, type UnwrapSchema } from 'elysia'

export const BatchpaymentsModel = {
  getBatchPaymentsQuery: t.Object({ where: t.Optional(t.String()), order: t.Optional(t.String()) }),
  getBatchPaymentsHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'if-modified-since': t.Optional(t.Date()),
  }),
  createBatchPaymentQuery: t.Object({ summarizeErrors: t.Optional(t.Boolean({ default: false })) }),
  createBatchPaymentHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  deleteBatchPaymentHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getBatchPaymentParams: t.Object({ BatchPaymentID: t.String({ format: 'uuid' }) }),
  getBatchPaymentHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  deleteBatchPaymentByUrlParamParams: t.Object({ BatchPaymentID: t.String({ format: 'uuid' }) }),
  deleteBatchPaymentByUrlParamHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getBatchPaymentHistoryParams: t.Object({ BatchPaymentID: t.String({ format: 'uuid' }) }),
  getBatchPaymentHistoryHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createBatchPaymentHistoryRecordParams: t.Object({ BatchPaymentID: t.String({ format: 'uuid' }) }),
  createBatchPaymentHistoryRecordHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
} as const

export type BatchpaymentsModel = {
  [k in keyof typeof BatchpaymentsModel]: UnwrapSchema<(typeof BatchpaymentsModel)[k]>
}
