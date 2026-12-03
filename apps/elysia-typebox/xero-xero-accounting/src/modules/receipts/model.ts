import { t, type UnwrapSchema } from 'elysia'

export const ReceiptsModel = {
  getReceiptsQuery: t.Object({
    where: t.Optional(t.String()),
    order: t.Optional(t.String()),
    unitdp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getReceiptsHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'if-modified-since': t.Optional(t.Date()),
  }),
  createReceiptQuery: t.Object({ unitdp: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
  createReceiptHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getReceiptParams: t.Object({ ReceiptID: t.String({ format: 'uuid' }) }),
  getReceiptQuery: t.Object({ unitdp: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
  getReceiptHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  updateReceiptParams: t.Object({ ReceiptID: t.String({ format: 'uuid' }) }),
  updateReceiptQuery: t.Object({ unitdp: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
  updateReceiptHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getReceiptAttachmentsParams: t.Object({ ReceiptID: t.String({ format: 'uuid' }) }),
  getReceiptAttachmentsHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getReceiptAttachmentByIdParams: t.Object({
    ReceiptID: t.String({ format: 'uuid' }),
    AttachmentID: t.String({ format: 'uuid' }),
  }),
  getReceiptAttachmentByIdHeaders: t.Object({
    'xero-tenant-id': t.String(),
    contenttype: t.String(),
  }),
  getReceiptAttachmentByFileNameParams: t.Object({
    ReceiptID: t.String({ format: 'uuid' }),
    AttachmentID: t.String(),
  }),
  getReceiptAttachmentByFileNameHeaders: t.Object({
    'xero-tenant-id': t.String(),
    contenttype: t.String(),
  }),
  createReceiptAttachmentByFileNameParams: t.Object({
    ReceiptID: t.String({ format: 'uuid' }),
    AttachmentID: t.String(),
  }),
  createReceiptAttachmentByFileNameHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  createReceiptAttachmentByFileNameBody: t.String({ format: 'byte' }),
  updateReceiptAttachmentByFileNameParams: t.Object({
    ReceiptID: t.String({ format: 'uuid' }),
    AttachmentID: t.String(),
  }),
  updateReceiptAttachmentByFileNameHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  updateReceiptAttachmentByFileNameBody: t.String({ format: 'byte' }),
  getReceiptHistoryParams: t.Object({ ReceiptID: t.String({ format: 'uuid' }) }),
  getReceiptHistoryHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createReceiptHistoryParams: t.Object({ ReceiptID: t.String({ format: 'uuid' }) }),
  createReceiptHistoryHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
} as const

export type ReceiptsModel = {
  [k in keyof typeof ReceiptsModel]: UnwrapSchema<(typeof ReceiptsModel)[k]>
}
