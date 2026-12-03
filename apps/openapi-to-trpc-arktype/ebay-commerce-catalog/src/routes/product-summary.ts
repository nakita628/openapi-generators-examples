import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProductSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const productSummaryRouter = t.router({
  getProductSummarySearch: t.procedure
    .input(
      type({
        'aspect_filter?': 'string',
        'category_ids?': 'string',
        'fieldgroups?': 'string',
        'gtin?': 'string',
        'limit?': 'string',
        'mpn?': 'string',
        'offset?': 'string',
        'q?': 'string',
      }),
    )
    .output(ProductSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
