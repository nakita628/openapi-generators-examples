import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const handpickedRouter = t.router({
  getHandpickedSlug: t.procedure
    .input(
      type({
        slug: 'string',
        'query?': 'string',
        'auction_price_max?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'category?': 'string',
        'product_type?': 'string',
        'conditions?': 'string[]',
        'decade?': 'string',
        'finish?': 'string',
        'handmade?': 'boolean',
        'item_city?': 'string',
        'item_country?': 'string',
        'item_region?': 'string',
        'item_state?': 'string',
        'make?': 'string[]',
        'model?': 'string',
        'must_not?': 'string',
        'price_max?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'price_min?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'currency?': 'string',
        'year_max?': 'number.integer',
        'year_min?': 'number.integer',
        'accepts_gift_cards?': 'boolean',
        'preferred_seller?': 'boolean',
        'shop?': 'string',
        'shop_id?': 'string',
        'listing_type?': 'string',
        'ships_to?': 'string',
        'exclude_auctions?': 'boolean',
        'accepts_payment_plans?': 'boolean',
        'watchers_count_min?': 'number.integer',
        'not_ids?': 'string[]',
        'local_pickup?': 'boolean',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
