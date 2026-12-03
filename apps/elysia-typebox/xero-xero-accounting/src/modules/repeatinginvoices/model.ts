import { t, type UnwrapSchema } from 'elysia'

export const RepeatinginvoicesModel = {
  getRepeatingInvoicesQuery: t.Object({
    where: t.Optional(t.String()),
    order: t.Optional(t.String()),
  }),
  getRepeatingInvoicesHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createRepeatingInvoicesQuery: t.Object({
    summarizeErrors: t.Optional(t.Boolean({ default: false })),
  }),
  createRepeatingInvoicesHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  updateOrCreateRepeatingInvoicesQuery: t.Object({
    summarizeErrors: t.Optional(t.Boolean({ default: false })),
  }),
  updateOrCreateRepeatingInvoicesHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getRepeatingInvoiceParams: t.Object({ RepeatingInvoiceID: t.String({ format: 'uuid' }) }),
  getRepeatingInvoiceHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  updateRepeatingInvoiceParams: t.Object({ RepeatingInvoiceID: t.String({ format: 'uuid' }) }),
  updateRepeatingInvoiceHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getRepeatingInvoiceAttachmentsParams: t.Object({
    RepeatingInvoiceID: t.String({ format: 'uuid' }),
  }),
  getRepeatingInvoiceAttachmentsHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getRepeatingInvoiceAttachmentByIdParams: t.Object({
    RepeatingInvoiceID: t.String({ format: 'uuid' }),
    AttachmentID: t.String({ format: 'uuid' }),
  }),
  getRepeatingInvoiceAttachmentByIdHeaders: t.Object({
    'xero-tenant-id': t.String(),
    contenttype: t.String(),
  }),
  getRepeatingInvoiceAttachmentByFileNameParams: t.Object({
    RepeatingInvoiceID: t.String({ format: 'uuid' }),
    AttachmentID: t.String(),
  }),
  getRepeatingInvoiceAttachmentByFileNameHeaders: t.Object({
    'xero-tenant-id': t.String(),
    contenttype: t.String(),
  }),
  createRepeatingInvoiceAttachmentByFileNameParams: t.Object({
    RepeatingInvoiceID: t.String({ format: 'uuid' }),
    AttachmentID: t.String(),
  }),
  createRepeatingInvoiceAttachmentByFileNameHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  createRepeatingInvoiceAttachmentByFileNameBody: t.String({ format: 'byte' }),
  updateRepeatingInvoiceAttachmentByFileNameParams: t.Object({
    RepeatingInvoiceID: t.String({ format: 'uuid' }),
    AttachmentID: t.String(),
  }),
  updateRepeatingInvoiceAttachmentByFileNameHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  updateRepeatingInvoiceAttachmentByFileNameBody: t.String({ format: 'byte' }),
  getRepeatingInvoiceHistoryParams: t.Object({ RepeatingInvoiceID: t.String({ format: 'uuid' }) }),
  getRepeatingInvoiceHistoryHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createRepeatingInvoiceHistoryParams: t.Object({
    RepeatingInvoiceID: t.String({ format: 'uuid' }),
  }),
  createRepeatingInvoiceHistoryHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
} as const

export type RepeatinginvoicesModel = {
  [k in keyof typeof RepeatinginvoicesModel]: UnwrapSchema<(typeof RepeatinginvoicesModel)[k]>
}
