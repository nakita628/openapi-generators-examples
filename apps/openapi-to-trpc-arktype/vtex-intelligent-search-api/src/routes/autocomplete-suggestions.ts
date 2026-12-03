import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AutocompleteSearchSuggestionsSchema } from '../components'

const t = initTRPC.create()

export const autocompleteSuggestionsRouter = t.router({
  getAutocompleteSuggestions: t.procedure
    .input(type({ 'query?': 'string', 'locale?': 'string | null' }))
    .output(AutocompleteSearchSuggestionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
