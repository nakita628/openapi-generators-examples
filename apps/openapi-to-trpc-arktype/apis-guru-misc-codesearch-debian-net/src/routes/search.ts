import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SearchResultSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
    .input(type({ query: 'string', 'match_mode?': "'literal' | 'regexp'" }))
    .output(type(SearchResultSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
