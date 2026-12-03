import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const filtersRouter = t.router({
  getFiltersCreate: t.procedure
    .input(
      type({ 'base?': 'string', 'exclude?': 'string', 'include?': 'string', 'unsafe?': 'boolean' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFiltersFilters: t.procedure.input(type({ filters: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
