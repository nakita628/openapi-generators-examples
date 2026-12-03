import { t, type UnwrapSchema } from 'elysia'

export const AccountsModel = {
  getAccountsQuery: t.Object({ where: t.Optional(t.String()), order: t.Optional(t.String()) }),
  getAccountsHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'if-modified-since': t.Optional(t.Date()),
  }),
  createAccountHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getAccountParams: t.Object({ AccountID: t.String({ format: 'uuid' }) }),
  getAccountHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  updateAccountParams: t.Object({ AccountID: t.String({ format: 'uuid' }) }),
  updateAccountHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  deleteAccountParams: t.Object({ AccountID: t.String({ format: 'uuid' }) }),
  deleteAccountHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getAccountAttachmentsParams: t.Object({ AccountID: t.String({ format: 'uuid' }) }),
  getAccountAttachmentsHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getAccountAttachmentByIdParams: t.Object({
    AccountID: t.String({ format: 'uuid' }),
    AttachmentID: t.String({ format: 'uuid' }),
  }),
  getAccountAttachmentByIdHeaders: t.Object({
    'xero-tenant-id': t.String(),
    contenttype: t.String(),
  }),
  getAccountAttachmentByFileNameParams: t.Object({
    AccountID: t.String({ format: 'uuid' }),
    AttachmentID: t.String(),
  }),
  getAccountAttachmentByFileNameHeaders: t.Object({
    'xero-tenant-id': t.String(),
    contenttype: t.String(),
  }),
  createAccountAttachmentByFileNameParams: t.Object({
    AccountID: t.String({ format: 'uuid' }),
    AttachmentID: t.String(),
  }),
  createAccountAttachmentByFileNameHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  createAccountAttachmentByFileNameBody: t.String({ format: 'byte' }),
  updateAccountAttachmentByFileNameParams: t.Object({
    AccountID: t.String({ format: 'uuid' }),
    AttachmentID: t.String(),
  }),
  updateAccountAttachmentByFileNameHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  updateAccountAttachmentByFileNameBody: t.String({ format: 'byte' }),
} as const

export type AccountsModel = {
  [k in keyof typeof AccountsModel]: UnwrapSchema<(typeof AccountsModel)[k]>
}
