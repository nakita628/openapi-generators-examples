import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InvoiceGetResponseSchema } from '../components'

const t = initTRPC.create()

export const invoicesRouter = t.router({
  getInvoicesInvoiceNumber: t.procedure
    .input(type({ invoice_number: 'string' }))
    .output(InvoiceGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
