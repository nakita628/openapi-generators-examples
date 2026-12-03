import { t, type UnwrapSchema } from 'elysia'

export const LinkedtransactionsModel = {
  getLinkedTransactionsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    LinkedTransactionID: t.Optional(t.String({ format: 'uuid' })),
    SourceTransactionID: t.Optional(t.String({ format: 'uuid' })),
    ContactID: t.Optional(t.String({ format: 'uuid' })),
    Status: t.Optional(t.String()),
    TargetTransactionID: t.Optional(t.String({ format: 'uuid' })),
  }),
  getLinkedTransactionsHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createLinkedTransactionHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getLinkedTransactionParams: t.Object({ LinkedTransactionID: t.String({ format: 'uuid' }) }),
  getLinkedTransactionHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  updateLinkedTransactionParams: t.Object({ LinkedTransactionID: t.String({ format: 'uuid' }) }),
  updateLinkedTransactionHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  deleteLinkedTransactionParams: t.Object({ LinkedTransactionID: t.String({ format: 'uuid' }) }),
  deleteLinkedTransactionHeaders: t.Object({ 'xero-tenant-id': t.String() }),
} as const

export type LinkedtransactionsModel = {
  [k in keyof typeof LinkedtransactionsModel]: UnwrapSchema<(typeof LinkedtransactionsModel)[k]>
}
