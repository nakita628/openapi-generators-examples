import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FormatEnumSchema, GetCryptocurrencyExchanges200ResponseSchema } from '../components'

const t = initTRPC.create()

export const cryptocurrencyExchangesRouter = t.router({
  getCryptocurrencyExchanges: t.procedure
    .input(type({ 'format?': FormatEnumSchema, 'delimiter?': 'string' }))
    .output(GetCryptocurrencyExchanges200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
