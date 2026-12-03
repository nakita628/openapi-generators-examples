import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProductSearchSchema } from '../components'

const t = initTRPC.create()

export const productSearchRouter = t.router({
  getProductSearchFacets: t.procedure
    .input(
      type({
        facets: 'string | null',
        'query?': 'string',
        'simulationBehavior?': "'default' | 'skip' | 'only1P' | null",
        'count?': 'number | null',
        'page?': 'number | null',
        'sort?':
          "'price:desc' | 'price:asc' | 'orders:desc' | 'name:desc' | 'name:asc' | 'release:desc' | 'discount:desc' | null",
        'locale?': 'string | null',
        'hideUnavailableItems?': 'boolean',
      }),
    )
    .output(ProductSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
