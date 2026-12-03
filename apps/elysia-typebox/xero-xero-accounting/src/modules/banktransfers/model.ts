import { t, type UnwrapSchema } from 'elysia'

export const BanktransfersModel = {
  getBankTransfersQuery: t.Object({
    where: t.Optional(t.String()),
    order: t.Optional(t.String()),
    includeDeleted: t.Optional(t.Boolean()),
  }),
  getBankTransfersHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'if-modified-since': t.Optional(t.Date()),
  }),
  createBankTransferHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  deleteBankTransfersQuery: t.Object({
    summarizeErrors: t.Optional(t.Boolean({ default: false })),
  }),
  deleteBankTransfersHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getBankTransferParams: t.Object({ BankTransferID: t.String({ format: 'uuid' }) }),
  getBankTransferHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  deleteBankTransferParams: t.Object({ BankTransferID: t.String({ format: 'uuid' }) }),
  deleteBankTransferHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getBankTransferAttachmentsParams: t.Object({ BankTransferID: t.String({ format: 'uuid' }) }),
  getBankTransferAttachmentsHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getBankTransferAttachmentByIdParams: t.Object({
    BankTransferID: t.String({ format: 'uuid' }),
    AttachmentID: t.String({ format: 'uuid' }),
  }),
  getBankTransferAttachmentByIdHeaders: t.Object({
    'xero-tenant-id': t.String(),
    contenttype: t.String(),
  }),
  getBankTransferAttachmentByFileNameParams: t.Object({
    BankTransferID: t.String({ format: 'uuid' }),
    AttachmentID: t.String(),
  }),
  getBankTransferAttachmentByFileNameHeaders: t.Object({
    'xero-tenant-id': t.String(),
    contenttype: t.String(),
  }),
  createBankTransferAttachmentByFileNameParams: t.Object({
    BankTransferID: t.String({ format: 'uuid' }),
    AttachmentID: t.String(),
  }),
  createBankTransferAttachmentByFileNameHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  createBankTransferAttachmentByFileNameBody: t.String({ format: 'byte' }),
  updateBankTransferAttachmentByFileNameParams: t.Object({
    BankTransferID: t.String({ format: 'uuid' }),
    AttachmentID: t.String(),
  }),
  updateBankTransferAttachmentByFileNameHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  updateBankTransferAttachmentByFileNameBody: t.String({ format: 'byte' }),
  getBankTransferHistoryParams: t.Object({ BankTransferID: t.String({ format: 'uuid' }) }),
  getBankTransferHistoryHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createBankTransferHistoryRecordParams: t.Object({ BankTransferID: t.String({ format: 'uuid' }) }),
  createBankTransferHistoryRecordHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
} as const

export type BanktransfersModel = {
  [k in keyof typeof BanktransfersModel]: UnwrapSchema<(typeof BanktransfersModel)[k]>
}
