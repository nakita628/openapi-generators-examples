import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CountryDefinitionSchema, MetaSchema } from '../components'

const t = initTRPC.create()

export const countriesRouter = t.router({
  getCountries: t.procedure
    .output(type({ data: type(CountryDefinitionSchema).array(), meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
