import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SearchSuggestionsSchema } from '../components'

const t = initTRPC.create()

export const searchSuggestionsRouter = t.router({
  getSearchSuggestions: t.procedure
    .input(type({ 'query?': 'string', 'locale?': 'string | null' }))
    .output(SearchSuggestionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
