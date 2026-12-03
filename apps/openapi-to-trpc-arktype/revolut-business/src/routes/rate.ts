import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CurrencySchema, ExchangeRateResponseSchema } from '../components'

const t = initTRPC.create()

export const rateRouter = t.router({
  getRate: t.procedure
    .input(type({ from: CurrencySchema, 'amount?': 'number', to: CurrencySchema }))
    .output(ExchangeRateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
