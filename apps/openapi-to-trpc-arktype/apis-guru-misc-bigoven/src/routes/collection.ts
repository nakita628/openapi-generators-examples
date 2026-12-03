import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BigOvenModelAPI2CollectionInfoSchema,
  BigOvenModelAPI2RecipeSearchResultSchema,
} from '../components'

const t = initTRPC.create()

export const collectionRouter = t.router({
  getCollectionId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'rpp?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pg?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'test?': 'boolean',
        'sessionForLogging?': 'string',
      }),
    )
    .output(BigOvenModelAPI2RecipeSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionIdMeta: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(BigOvenModelAPI2CollectionInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
