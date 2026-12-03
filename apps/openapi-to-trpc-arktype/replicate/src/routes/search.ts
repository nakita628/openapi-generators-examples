import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SchemasSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
    .input(type({ query: 'string', 'limit?': 'number.integer >= 1 & number.integer <= 50' }))
    .output(SchemasSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
