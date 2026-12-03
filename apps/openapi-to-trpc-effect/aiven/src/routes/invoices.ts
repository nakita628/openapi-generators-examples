import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InvoiceGetResponseSchema } from '../components'

const t = initTRPC.create()

export const invoicesRouter = t.router({
  getInvoicesInvoiceNumber: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ invoice_number: Schema.String })))
    .output(Schema.toStandardSchemaV1(InvoiceGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
