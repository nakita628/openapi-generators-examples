import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const priceguideRouter = t.router({
  getPriceguideIdTransactionsSummary: t.procedure
    .input(type({ id: 'string', 'number_of_months?': 'number.integer', 'condition?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
