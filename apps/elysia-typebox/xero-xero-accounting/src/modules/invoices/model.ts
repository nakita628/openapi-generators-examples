import { t, type UnwrapSchema } from 'elysia'

export const InvoicesModel = {
  getInvoicesQuery: t.Object({
    where: t.Optional(t.String()),
    order: t.Optional(t.String()),
    IDs: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    InvoiceNumbers: t.Optional(t.Array(t.String())),
    ContactIDs: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    Statuses: t.Optional(t.Array(t.String())),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    includeArchived: t.Optional(t.Boolean()),
    createdByMyApp: t.Optional(t.Boolean()),
    unitdp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    summaryOnly: t.Optional(t.Boolean({ default: false })),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    searchTerm: t.Optional(t.String()),
  }),
  getInvoicesHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'if-modified-since': t.Optional(t.Date()),
  }),
  createInvoicesQuery: t.Object({
    summarizeErrors: t.Optional(t.Boolean({ default: false })),
    unitdp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    allowBackorders: t.Optional(t.Boolean()),
  }),
  createInvoicesHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  updateOrCreateInvoicesQuery: t.Object({
    summarizeErrors: t.Optional(t.Boolean({ default: false })),
    unitdp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    allowBackorders: t.Optional(t.Boolean()),
  }),
  updateOrCreateInvoicesHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getInvoiceParams: t.Object({ InvoiceID: t.String({ format: 'uuid' }) }),
  getInvoiceQuery: t.Object({ unitdp: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
  getInvoiceHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  updateInvoiceParams: t.Object({ InvoiceID: t.String({ format: 'uuid' }) }),
  updateInvoiceQuery: t.Object({
    unitdp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    allowBackorders: t.Optional(t.Boolean()),
  }),
  updateInvoiceHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getInvoiceAsPdfParams: t.Object({ InvoiceID: t.String({ format: 'uuid' }) }),
  getInvoiceAsPdfHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getInvoiceAttachmentsParams: t.Object({ InvoiceID: t.String({ format: 'uuid' }) }),
  getInvoiceAttachmentsHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getInvoiceAttachmentByIdParams: t.Object({
    InvoiceID: t.String({ format: 'uuid' }),
    AttachmentID: t.String({ format: 'uuid' }),
  }),
  getInvoiceAttachmentByIdHeaders: t.Object({
    'xero-tenant-id': t.String(),
    contenttype: t.String(),
  }),
  getInvoiceAttachmentByFileNameParams: t.Object({
    InvoiceID: t.String({ format: 'uuid' }),
    AttachmentID: t.String(),
  }),
  getInvoiceAttachmentByFileNameHeaders: t.Object({
    'xero-tenant-id': t.String(),
    contenttype: t.String(),
  }),
  createInvoiceAttachmentByFileNameParams: t.Object({
    InvoiceID: t.String({ format: 'uuid' }),
    AttachmentID: t.String(),
  }),
  createInvoiceAttachmentByFileNameQuery: t.Object({
    IncludeOnline: t.Optional(t.Boolean({ default: false })),
  }),
  createInvoiceAttachmentByFileNameHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  createInvoiceAttachmentByFileNameBody: t.String({ format: 'byte' }),
  updateInvoiceAttachmentByFileNameParams: t.Object({
    InvoiceID: t.String({ format: 'uuid' }),
    AttachmentID: t.String(),
  }),
  updateInvoiceAttachmentByFileNameHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  updateInvoiceAttachmentByFileNameBody: t.String({ format: 'byte' }),
  getOnlineInvoiceParams: t.Object({ InvoiceID: t.String({ format: 'uuid' }) }),
  getOnlineInvoiceHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  emailInvoiceParams: t.Object({ InvoiceID: t.String({ format: 'uuid' }) }),
  emailInvoiceHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getInvoiceHistoryParams: t.Object({ InvoiceID: t.String({ format: 'uuid' }) }),
  getInvoiceHistoryHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createInvoiceHistoryParams: t.Object({ InvoiceID: t.String({ format: 'uuid' }) }),
  createInvoiceHistoryHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
} as const

export type InvoicesModel = {
  [k in keyof typeof InvoicesModel]: UnwrapSchema<(typeof InvoicesModel)[k]>
}
