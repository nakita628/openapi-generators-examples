import { t, type UnwrapSchema } from 'elysia'

export const OverpaymentsModel = {
  getOverpaymentsQuery: t.Object({
    where: t.Optional(t.String()),
    order: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    unitdp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    References: t.Optional(t.Array(t.String())),
  }),
  getOverpaymentsHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'if-modified-since': t.Optional(t.Date()),
  }),
  getOverpaymentParams: t.Object({ OverpaymentID: t.String({ format: 'uuid' }) }),
  getOverpaymentHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createOverpaymentAllocationsParams: t.Object({ OverpaymentID: t.String({ format: 'uuid' }) }),
  createOverpaymentAllocationsQuery: t.Object({
    summarizeErrors: t.Optional(t.Boolean({ default: false })),
  }),
  createOverpaymentAllocationsHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  deleteOverpaymentAllocationsParams: t.Object({
    OverpaymentID: t.String({ format: 'uuid' }),
    AllocationID: t.String({ format: 'uuid' }),
  }),
  deleteOverpaymentAllocationsHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getOverpaymentHistoryParams: t.Object({ OverpaymentID: t.String({ format: 'uuid' }) }),
  getOverpaymentHistoryHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createOverpaymentHistoryParams: t.Object({ OverpaymentID: t.String({ format: 'uuid' }) }),
  createOverpaymentHistoryHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
} as const

export type OverpaymentsModel = {
  [k in keyof typeof OverpaymentsModel]: UnwrapSchema<(typeof OverpaymentsModel)[k]>
}
