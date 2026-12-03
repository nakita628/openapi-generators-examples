import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RelatedSearchesResponseSchema } from '../components'

const t = initTRPC.create()

export const relatedSearchesRouter = t.router({
  getRelatedSearches: t.procedure
    .input(type({ q: 'string' }))
    .output(RelatedSearchesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
