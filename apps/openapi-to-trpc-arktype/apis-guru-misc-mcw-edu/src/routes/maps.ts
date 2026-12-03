import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const mapsRouter = t.router({
  getMapsChrChromosomeMapKey: t.procedure
    .input(
      type({
        chromosome: 'string',
        mapKey: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapsChrMapKey: t.procedure
    .input(type({ mapKey: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapsSpeciesTypeKey: t.procedure
    .input(type({ speciesTypeKey: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
