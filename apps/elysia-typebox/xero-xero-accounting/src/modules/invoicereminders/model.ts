import { t, type UnwrapSchema } from 'elysia'

export const InvoiceremindersModel = {
  getInvoiceRemindersHeaders: t.Object({ 'xero-tenant-id': t.String() }),
} as const

export type InvoiceremindersModel = {
  [k in keyof typeof InvoiceremindersModel]: UnwrapSchema<(typeof InvoiceremindersModel)[k]>
}
