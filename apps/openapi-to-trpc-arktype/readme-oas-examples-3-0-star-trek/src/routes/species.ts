import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SpeciesBaseResponseSchema, SpeciesFullResponseSchema } from '../components'

const t = initTRPC.create()

export const speciesRouter = t.router({
  getSpecies: t.procedure
    .input(type({ uid: 'string', 'apiKey?': 'string' }))
    .output(SpeciesFullResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpeciesSearch: t.procedure
    .input(
      type({
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'apiKey?': 'string',
      }),
    )
    .output(SpeciesBaseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpeciesSearch: t.procedure
    .input(
      type({
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
        'apiKey?': 'string',
      }),
    )
    .output(SpeciesBaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
