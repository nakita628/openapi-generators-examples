import { t, type UnwrapSchema } from 'elysia'

export const ContactsModel = {
  getContactsQuery: t.Object({
    where: t.Optional(t.String()),
    order: t.Optional(t.String()),
    IDs: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    includeArchived: t.Optional(t.Boolean()),
    summaryOnly: t.Optional(t.Boolean({ default: false })),
    searchTerm: t.Optional(t.String()),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getContactsHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'if-modified-since': t.Optional(t.Date()),
  }),
  createContactsQuery: t.Object({ summarizeErrors: t.Optional(t.Boolean({ default: false })) }),
  createContactsHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  updateOrCreateContactsQuery: t.Object({
    summarizeErrors: t.Optional(t.Boolean({ default: false })),
  }),
  updateOrCreateContactsHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getContactByContactNumberParams: t.Object({ ContactNumber: t.String() }),
  getContactByContactNumberHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getContactParams: t.Object({ ContactNumber: t.String({ format: 'uuid' }) }),
  getContactHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  updateContactParams: t.Object({ ContactNumber: t.String({ format: 'uuid' }) }),
  updateContactHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getContactAttachmentsParams: t.Object({ ContactNumber: t.String({ format: 'uuid' }) }),
  getContactAttachmentsHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getContactAttachmentByIdParams: t.Object({
    ContactNumber: t.String({ format: 'uuid' }),
    AttachmentID: t.String({ format: 'uuid' }),
  }),
  getContactAttachmentByIdHeaders: t.Object({
    'xero-tenant-id': t.String(),
    contenttype: t.String(),
  }),
  getContactAttachmentByFileNameParams: t.Object({
    ContactNumber: t.String({ format: 'uuid' }),
    AttachmentID: t.String(),
  }),
  getContactAttachmentByFileNameHeaders: t.Object({
    'xero-tenant-id': t.String(),
    contenttype: t.String(),
  }),
  createContactAttachmentByFileNameParams: t.Object({
    ContactNumber: t.String({ format: 'uuid' }),
    AttachmentID: t.String(),
  }),
  createContactAttachmentByFileNameHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  createContactAttachmentByFileNameBody: t.String({ format: 'byte' }),
  updateContactAttachmentByFileNameParams: t.Object({
    ContactNumber: t.String({ format: 'uuid' }),
    AttachmentID: t.String(),
  }),
  updateContactAttachmentByFileNameHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  updateContactAttachmentByFileNameBody: t.String({ format: 'byte' }),
  getContactCISSettingsParams: t.Object({ ContactNumber: t.String({ format: 'uuid' }) }),
  getContactCISSettingsHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getContactHistoryParams: t.Object({ ContactNumber: t.String({ format: 'uuid' }) }),
  getContactHistoryHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createContactHistoryParams: t.Object({ ContactNumber: t.String({ format: 'uuid' }) }),
  createContactHistoryHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
} as const

export type ContactsModel = {
  [k in keyof typeof ContactsModel]: UnwrapSchema<(typeof ContactsModel)[k]>
}
