import { t, type UnwrapSchema } from 'elysia'

export const QuotesModel = {
  getQuotesQuery: t.Object({
    DateFrom: t.Optional(t.Date()),
    DateTo: t.Optional(t.Date()),
    ExpiryDateFrom: t.Optional(t.Date()),
    ExpiryDateTo: t.Optional(t.Date()),
    ContactID: t.Optional(t.String({ format: 'uuid' })),
    Status: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    order: t.Optional(t.String()),
    QuoteNumber: t.Optional(t.String()),
  }),
  getQuotesHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'if-modified-since': t.Optional(t.Date()),
  }),
  createQuotesQuery: t.Object({ summarizeErrors: t.Optional(t.Boolean({ default: false })) }),
  createQuotesHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  updateOrCreateQuotesQuery: t.Object({
    summarizeErrors: t.Optional(t.Boolean({ default: false })),
  }),
  updateOrCreateQuotesHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getQuoteParams: t.Object({ QuoteID: t.String({ format: 'uuid' }) }),
  getQuoteHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  updateQuoteParams: t.Object({ QuoteID: t.String({ format: 'uuid' }) }),
  updateQuoteHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getQuoteHistoryParams: t.Object({ QuoteID: t.String({ format: 'uuid' }) }),
  getQuoteHistoryHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createQuoteHistoryParams: t.Object({ QuoteID: t.String({ format: 'uuid' }) }),
  createQuoteHistoryHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getQuoteAsPdfParams: t.Object({ QuoteID: t.String({ format: 'uuid' }) }),
  getQuoteAsPdfHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getQuoteAttachmentsParams: t.Object({ QuoteID: t.String({ format: 'uuid' }) }),
  getQuoteAttachmentsHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getQuoteAttachmentByIdParams: t.Object({
    QuoteID: t.String({ format: 'uuid' }),
    AttachmentID: t.String({ format: 'uuid' }),
  }),
  getQuoteAttachmentByIdHeaders: t.Object({
    'xero-tenant-id': t.String(),
    contenttype: t.String(),
  }),
  getQuoteAttachmentByFileNameParams: t.Object({
    QuoteID: t.String({ format: 'uuid' }),
    AttachmentID: t.String(),
  }),
  getQuoteAttachmentByFileNameHeaders: t.Object({
    'xero-tenant-id': t.String(),
    contenttype: t.String(),
  }),
  createQuoteAttachmentByFileNameParams: t.Object({
    QuoteID: t.String({ format: 'uuid' }),
    AttachmentID: t.String(),
  }),
  createQuoteAttachmentByFileNameHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  createQuoteAttachmentByFileNameBody: t.String({ format: 'byte' }),
  updateQuoteAttachmentByFileNameParams: t.Object({
    QuoteID: t.String({ format: 'uuid' }),
    AttachmentID: t.String(),
  }),
  updateQuoteAttachmentByFileNameHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  updateQuoteAttachmentByFileNameBody: t.String({ format: 'byte' }),
} as const

export type QuotesModel = { [k in keyof typeof QuotesModel]: UnwrapSchema<(typeof QuotesModel)[k]> }
