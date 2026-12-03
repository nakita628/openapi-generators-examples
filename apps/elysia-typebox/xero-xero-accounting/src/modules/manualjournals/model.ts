import { t, type UnwrapSchema } from 'elysia'

export const ManualjournalsModel = {
  getManualJournalsQuery: t.Object({
    where: t.Optional(t.String()),
    order: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getManualJournalsHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'if-modified-since': t.Optional(t.Date()),
  }),
  createManualJournalsQuery: t.Object({
    summarizeErrors: t.Optional(t.Boolean({ default: false })),
  }),
  createManualJournalsHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  updateOrCreateManualJournalsQuery: t.Object({
    summarizeErrors: t.Optional(t.Boolean({ default: false })),
  }),
  updateOrCreateManualJournalsHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getManualJournalParams: t.Object({ ManualJournalID: t.String({ format: 'uuid' }) }),
  getManualJournalHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  updateManualJournalParams: t.Object({ ManualJournalID: t.String({ format: 'uuid' }) }),
  updateManualJournalHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getManualJournalAttachmentsParams: t.Object({ ManualJournalID: t.String({ format: 'uuid' }) }),
  getManualJournalAttachmentsHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getManualJournalAttachmentByIdParams: t.Object({
    ManualJournalID: t.String({ format: 'uuid' }),
    AttachmentID: t.String({ format: 'uuid' }),
  }),
  getManualJournalAttachmentByIdHeaders: t.Object({
    'xero-tenant-id': t.String(),
    contenttype: t.String(),
  }),
  getManualJournalAttachmentByFileNameParams: t.Object({
    ManualJournalID: t.String({ format: 'uuid' }),
    AttachmentID: t.String(),
  }),
  getManualJournalAttachmentByFileNameHeaders: t.Object({
    'xero-tenant-id': t.String(),
    contenttype: t.String(),
  }),
  createManualJournalAttachmentByFileNameParams: t.Object({
    ManualJournalID: t.String({ format: 'uuid' }),
    AttachmentID: t.String(),
  }),
  createManualJournalAttachmentByFileNameHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  createManualJournalAttachmentByFileNameBody: t.String({ format: 'byte' }),
  updateManualJournalAttachmentByFileNameParams: t.Object({
    ManualJournalID: t.String({ format: 'uuid' }),
    AttachmentID: t.String(),
  }),
  updateManualJournalAttachmentByFileNameHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  updateManualJournalAttachmentByFileNameBody: t.String({ format: 'byte' }),
  getManualJournalsHistoryParams: t.Object({ ManualJournalID: t.String({ format: 'uuid' }) }),
  getManualJournalsHistoryHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createManualJournalHistoryRecordParams: t.Object({
    ManualJournalID: t.String({ format: 'uuid' }),
  }),
  createManualJournalHistoryRecordHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
} as const

export type ManualjournalsModel = {
  [k in keyof typeof ManualjournalsModel]: UnwrapSchema<(typeof ManualjournalsModel)[k]>
}
