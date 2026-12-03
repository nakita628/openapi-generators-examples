import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FiltersSchema } from '../components'

const t = initTRPC.create()

export const filtersRouter = t.router({
  getFilters: t.procedure.output(FiltersSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFiltersEndpoint: t.procedure
    .input(type({ endpoint: "'entries' | 'inflections' | 'translations'" }))
    .output(FiltersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
