import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CurrenciesSchema, CurrencySchema } from '../components'

const t = initTRPC.create()

export const CurrenciesRouter = t.router({
  getCurrencies: t.procedure
    .input(type({ 'where?': 'string', 'order?': 'string' }))
    .output(CurrenciesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCurrencies: t.procedure
    .input(CurrencySchema)
    .output(CurrenciesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
