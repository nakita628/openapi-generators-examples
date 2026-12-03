import { t, type UnwrapSchema } from 'elysia'

export const InvoicesModel = {
  getInvoiceByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type InvoicesModel = {
  [k in keyof typeof InvoicesModel]: UnwrapSchema<(typeof InvoicesModel)[k]>
}
