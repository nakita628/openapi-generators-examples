import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  downloadInvoicePDFParams: t.Object({ invoiceId: t.String() }),
  downloadInvoicePDFResponse200: t.Unknown(),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
