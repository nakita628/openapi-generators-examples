import { t, type UnwrapSchema } from 'elysia'

export const CreditnotesModel = {
  getCreditNotesQuery: t.Object({
    where: t.Optional(t.String()),
    order: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    unitdp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getCreditNotesHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'if-modified-since': t.Optional(t.Date()),
  }),
  createCreditNotesQuery: t.Object({
    summarizeErrors: t.Optional(t.Boolean({ default: false })),
    unitdp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  createCreditNotesHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  updateOrCreateCreditNotesQuery: t.Object({
    summarizeErrors: t.Optional(t.Boolean({ default: false })),
    unitdp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  updateOrCreateCreditNotesHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getCreditNoteParams: t.Object({ CreditNoteID: t.String({ format: 'uuid' }) }),
  getCreditNoteQuery: t.Object({ unitdp: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
  getCreditNoteHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  updateCreditNoteParams: t.Object({ CreditNoteID: t.String({ format: 'uuid' }) }),
  updateCreditNoteQuery: t.Object({ unitdp: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
  updateCreditNoteHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getCreditNoteAttachmentsParams: t.Object({ CreditNoteID: t.String({ format: 'uuid' }) }),
  getCreditNoteAttachmentsHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getCreditNoteAttachmentByIdParams: t.Object({
    CreditNoteID: t.String({ format: 'uuid' }),
    AttachmentID: t.String({ format: 'uuid' }),
  }),
  getCreditNoteAttachmentByIdHeaders: t.Object({
    'xero-tenant-id': t.String(),
    contenttype: t.String(),
  }),
  getCreditNoteAttachmentByFileNameParams: t.Object({
    CreditNoteID: t.String({ format: 'uuid' }),
    AttachmentID: t.String(),
  }),
  getCreditNoteAttachmentByFileNameHeaders: t.Object({
    'xero-tenant-id': t.String(),
    contenttype: t.String(),
  }),
  createCreditNoteAttachmentByFileNameParams: t.Object({
    CreditNoteID: t.String({ format: 'uuid' }),
    AttachmentID: t.String(),
  }),
  createCreditNoteAttachmentByFileNameQuery: t.Object({
    IncludeOnline: t.Optional(t.Boolean({ default: false })),
  }),
  createCreditNoteAttachmentByFileNameHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  createCreditNoteAttachmentByFileNameBody: t.String({ format: 'byte' }),
  updateCreditNoteAttachmentByFileNameParams: t.Object({
    CreditNoteID: t.String({ format: 'uuid' }),
    AttachmentID: t.String(),
  }),
  updateCreditNoteAttachmentByFileNameHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  updateCreditNoteAttachmentByFileNameBody: t.String({ format: 'byte' }),
  getCreditNoteAsPdfParams: t.Object({ CreditNoteID: t.String({ format: 'uuid' }) }),
  getCreditNoteAsPdfHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createCreditNoteAllocationParams: t.Object({ CreditNoteID: t.String({ format: 'uuid' }) }),
  createCreditNoteAllocationQuery: t.Object({
    summarizeErrors: t.Optional(t.Boolean({ default: false })),
  }),
  createCreditNoteAllocationHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  deleteCreditNoteAllocationsParams: t.Object({
    CreditNoteID: t.String({ format: 'uuid' }),
    AllocationID: t.String({ format: 'uuid' }),
  }),
  deleteCreditNoteAllocationsHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getCreditNoteHistoryParams: t.Object({ CreditNoteID: t.String({ format: 'uuid' }) }),
  getCreditNoteHistoryHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createCreditNoteHistoryParams: t.Object({ CreditNoteID: t.String({ format: 'uuid' }) }),
  createCreditNoteHistoryHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
} as const

export type CreditnotesModel = {
  [k in keyof typeof CreditnotesModel]: UnwrapSchema<(typeof CreditnotesModel)[k]>
}
