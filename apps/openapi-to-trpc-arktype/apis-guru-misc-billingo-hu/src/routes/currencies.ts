import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConversationRateSchema, CurrencySchema } from '../components'

const t = initTRPC.create()

export const currenciesRouter = t.router({
  getCurrencies: t.procedure
    .input(type({ from: CurrencySchema, to: CurrencySchema }))
    .output(ConversationRateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
