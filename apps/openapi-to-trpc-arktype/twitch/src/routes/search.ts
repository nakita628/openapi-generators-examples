import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SearchCategoriesResponseSchema, SearchChannelsResponseSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchCategories: t.procedure
    .input(
      type({
        query: 'string',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'after?': 'string',
      }),
    )
    .output(SearchCategoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchChannels: t.procedure
    .input(
      type({
        query: 'string',
        'live_only?': 'boolean',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'after?': 'string',
      }),
    )
    .output(SearchChannelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
