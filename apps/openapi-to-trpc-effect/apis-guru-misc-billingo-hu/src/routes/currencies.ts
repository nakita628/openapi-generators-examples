import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConversationRateSchema, CurrencySchema } from '../components'

const t = initTRPC.create()

export const currenciesRouter = t.router({
  getCurrencies: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ from: CurrencySchema, to: CurrencySchema })))
    .output(Schema.toStandardSchemaV1(ConversationRateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
