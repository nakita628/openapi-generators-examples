import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SearchResponseSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
    .input(type({ q: 'string' }))
    .output(type(SearchResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
