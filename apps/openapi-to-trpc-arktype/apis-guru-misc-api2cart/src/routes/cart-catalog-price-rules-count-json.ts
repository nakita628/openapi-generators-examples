import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const cartCatalogPriceRulesCountJsonRouter = t.router({
  getCartCatalogPriceRulesCountJson: t.procedure
    .output(
      type({
        'result?': type({ 'catalog_price_rules_count?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
