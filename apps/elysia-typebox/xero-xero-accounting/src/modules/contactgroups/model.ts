import { t, type UnwrapSchema } from 'elysia'

export const ContactgroupsModel = {
  getContactGroupsQuery: t.Object({ where: t.Optional(t.String()), order: t.Optional(t.String()) }),
  getContactGroupsHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createContactGroupHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getContactGroupParams: t.Object({ ContactGroupID: t.String({ format: 'uuid' }) }),
  getContactGroupHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  updateContactGroupParams: t.Object({ ContactGroupID: t.String({ format: 'uuid' }) }),
  updateContactGroupHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  createContactGroupContactsParams: t.Object({ ContactGroupID: t.String({ format: 'uuid' }) }),
  createContactGroupContactsHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  deleteContactGroupContactsParams: t.Object({ ContactGroupID: t.String({ format: 'uuid' }) }),
  deleteContactGroupContactsHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  deleteContactGroupContactParams: t.Object({
    ContactGroupID: t.String({ format: 'uuid' }),
    ContactID: t.String({ format: 'uuid' }),
  }),
  deleteContactGroupContactHeaders: t.Object({ 'xero-tenant-id': t.String() }),
} as const

export type ContactgroupsModel = {
  [k in keyof typeof ContactgroupsModel]: UnwrapSchema<(typeof ContactgroupsModel)[k]>
}
