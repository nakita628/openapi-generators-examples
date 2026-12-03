import { t, type UnwrapSchema } from 'elysia'

export const PrepaymentsModel = {
  getPrepaymentsQuery: t.Object({
    where: t.Optional(t.String()),
    order: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    unitdp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    InvoiceNumbers: t.Optional(t.Array(t.String())),
    References: t.Optional(t.Array(t.String())),
  }),
  getPrepaymentsHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'if-modified-since': t.Optional(t.Date()),
  }),
  getPrepaymentParams: t.Object({ PrepaymentID: t.String({ format: 'uuid' }) }),
  getPrepaymentHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createPrepaymentAllocationsParams: t.Object({ PrepaymentID: t.String({ format: 'uuid' }) }),
  createPrepaymentAllocationsQuery: t.Object({
    summarizeErrors: t.Optional(t.Boolean({ default: false })),
  }),
  createPrepaymentAllocationsHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  deletePrepaymentAllocationsParams: t.Object({
    PrepaymentID: t.String({ format: 'uuid' }),
    AllocationID: t.String({ format: 'uuid' }),
  }),
  deletePrepaymentAllocationsHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getPrepaymentHistoryParams: t.Object({ PrepaymentID: t.String({ format: 'uuid' }) }),
  getPrepaymentHistoryHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createPrepaymentHistoryParams: t.Object({ PrepaymentID: t.String({ format: 'uuid' }) }),
  createPrepaymentHistoryHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
} as const

export type PrepaymentsModel = {
  [k in keyof typeof PrepaymentsModel]: UnwrapSchema<(typeof PrepaymentsModel)[k]>
}
