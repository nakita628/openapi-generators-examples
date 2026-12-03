import { t, type UnwrapSchema } from 'elysia'

export const BanktransactionsModel = {
  getBankTransactionsQuery: t.Object({
    where: t.Optional(t.String()),
    order: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    unitdp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    References: t.Optional(t.Array(t.String())),
  }),
  getBankTransactionsHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'if-modified-since': t.Optional(t.Date()),
  }),
  createBankTransactionsQuery: t.Object({
    summarizeErrors: t.Optional(t.Boolean({ default: false })),
    unitdp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  createBankTransactionsHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  updateOrCreateBankTransactionsQuery: t.Object({
    summarizeErrors: t.Optional(t.Boolean({ default: false })),
    unitdp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  updateOrCreateBankTransactionsHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getBankTransactionParams: t.Object({ BankTransactionID: t.String({ format: 'uuid' }) }),
  getBankTransactionQuery: t.Object({
    unitdp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getBankTransactionHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  updateBankTransactionParams: t.Object({ BankTransactionID: t.String({ format: 'uuid' }) }),
  updateBankTransactionQuery: t.Object({
    unitdp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  updateBankTransactionHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getBankTransactionAttachmentsParams: t.Object({
    BankTransactionID: t.String({ format: 'uuid' }),
  }),
  getBankTransactionAttachmentsHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getBankTransactionAttachmentByIdParams: t.Object({
    BankTransactionID: t.String({ format: 'uuid' }),
    AttachmentID: t.String({ format: 'uuid' }),
  }),
  getBankTransactionAttachmentByIdHeaders: t.Object({
    'xero-tenant-id': t.String(),
    contenttype: t.String(),
  }),
  getBankTransactionAttachmentByFileNameParams: t.Object({
    BankTransactionID: t.String({ format: 'uuid' }),
    AttachmentID: t.String(),
  }),
  getBankTransactionAttachmentByFileNameHeaders: t.Object({
    'xero-tenant-id': t.String(),
    contenttype: t.String(),
  }),
  createBankTransactionAttachmentByFileNameParams: t.Object({
    BankTransactionID: t.String({ format: 'uuid' }),
    AttachmentID: t.String(),
  }),
  createBankTransactionAttachmentByFileNameHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  createBankTransactionAttachmentByFileNameBody: t.String({ format: 'byte' }),
  updateBankTransactionAttachmentByFileNameParams: t.Object({
    BankTransactionID: t.String({ format: 'uuid' }),
    AttachmentID: t.String(),
  }),
  updateBankTransactionAttachmentByFileNameHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  updateBankTransactionAttachmentByFileNameBody: t.String({ format: 'byte' }),
  getBankTransactionsHistoryParams: t.Object({ BankTransactionID: t.String({ format: 'uuid' }) }),
  getBankTransactionsHistoryHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createBankTransactionHistoryRecordParams: t.Object({
    BankTransactionID: t.String({ format: 'uuid' }),
  }),
  createBankTransactionHistoryRecordHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
} as const

export type BanktransactionsModel = {
  [k in keyof typeof BanktransactionsModel]: UnwrapSchema<(typeof BanktransactionsModel)[k]>
}
