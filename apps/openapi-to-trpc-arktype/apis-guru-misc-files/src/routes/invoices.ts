import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AccountLineItemEntitySchema } from '../components'

const t = initTRPC.create()

export const invoicesRouter = t.router({
  getInvoices: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(AccountLineItemEntitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(AccountLineItemEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
