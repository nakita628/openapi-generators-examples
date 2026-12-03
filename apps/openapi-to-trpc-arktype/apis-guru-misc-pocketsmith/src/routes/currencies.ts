import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CurrencySchema } from '../components'

const t = initTRPC.create()

export const currenciesRouter = t.router({
  getCurrencies: t.procedure.output(type(CurrencySchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCurrenciesId: t.procedure
    .input(type({ id: 'string' }))
    .output(CurrencySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
