import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CurrencyDefinitionSchema, MetaSchema } from '../components'

const t = initTRPC.create()

export const currenciesRouter = t.router({
  getCurrencies: t.procedure
    .output(type({ data: type(CurrencyDefinitionSchema).array(), meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
