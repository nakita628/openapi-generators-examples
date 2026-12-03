import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const countriesRouter = t.router({
  getCountriesType: t.procedure.input(type({ type: "'movies' | 'shows'" })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
