import { t, type UnwrapSchema } from 'elysia'

export const InboxModel = { getInboxHeaders: t.Object({ 'xero-tenant-id': t.String() }) } as const

export type InboxModel = { [k in keyof typeof InboxModel]: UnwrapSchema<(typeof InboxModel)[k]> }
