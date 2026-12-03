import { t, type UnwrapSchema } from 'elysia'

export const InvoicesModel = { InvoiceGetParams: t.Object({ invoice_number: t.String() }) } as const

export type InvoicesModel = {
  [k in keyof typeof InvoicesModel]: UnwrapSchema<(typeof InvoicesModel)[k]>
}
