import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InvoiceSchema } from '../components'

const t = initTRPC.create()

export const invoicesRouter = t.router({
  getInvoicesId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(InvoiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
