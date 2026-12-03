import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CodeSearchResultsSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchCode: t.procedure
    .input(type({ q: 'string', 'page?': 'number.integer', 'limit?': 'number.integer' }))
    .output(CodeSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
