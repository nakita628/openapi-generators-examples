import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FacetsSchema } from '../components'

const t = initTRPC.create()

export const facetsRouter = t.router({
  getFacetsFacets: t.procedure
    .input(
      type({
        facets: 'string | null',
        'query?': 'string',
        'locale?': 'string | null',
        'hideUnavailableItems?': 'boolean',
      }),
    )
    .output(FacetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
