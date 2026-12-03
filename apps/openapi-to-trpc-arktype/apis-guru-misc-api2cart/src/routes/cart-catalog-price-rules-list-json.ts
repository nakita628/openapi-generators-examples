import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ModelResponseCartCatalogPriceRulesListSchema } from '../components'

const t = initTRPC.create()

export const cartCatalogPriceRulesListJsonRouter = t.router({
  getCartCatalogPriceRulesListJson: t.procedure
    .input(
      type({
        'page_cursor?': 'string',
        'start?': 'number.integer',
        'count?': 'number.integer',
        'ids?': 'string',
        'params?': 'string',
        'response_fields?': 'string',
        'exclude?': 'string',
      }),
    )
    .output(ModelResponseCartCatalogPriceRulesListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
