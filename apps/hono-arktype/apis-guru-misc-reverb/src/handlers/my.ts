import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const myHandler = new Hono()
  .get('/my/account', (c) => { throw new Error('Not implemented') })
  .put(
    '/my/account',
    sValidator(
      'json',
      type({
        'currency?': type('string').describe('The currency preference for the account'),
        'first_name?': type('string').describe('The first name of the account holder'),
        'last_name?': type('string').describe('The last name of the account holder'),
        'locale_code?': type('string').describe('The locale code for the account'),
        'shipping_region_code?': type('string').describe(
          'The shipping region preference for the account',
        ),
        'third_party_ad_data_consent?': type('boolean').describe(
          'The privacy setting preference for the account',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/addresses', (c) => { throw new Error('Not implemented') })
  .post('/my/addresses', (c) => { throw new Error('Not implemented') })
  .put('/my/addresses/:address_id', sValidator('param', type({ address_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/my/addresses/:address_id',
    sValidator('param', type({ address_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/conversations',
    sValidator(
      'query',
      type({
        'search?': 'string',
        'unread_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/conversations',
    sValidator(
      'json',
      type({
        body: type('string').describe('The body of the message'),
        'cloudinary_photos?': type('string[]').describe(
          'An array of cloudinary data hashes (Reverb internal use only).',
        ),
        'listing_id?': type('number.integer').describe('The id of the listing being discussed'),
        'recipient_id?': type('number.integer').describe(
          'The id of the user you are trying to contact',
        ),
        'recipient_uuid?': type('string').describe(
          'The uuid of the user you are trying to contact',
        ),
        'shop_id?': type('string').describe('The id of the shop you are trying to contact'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/conversations/:conversation_id/messages',
    sValidator('param', type({ conversation_id: 'string' })),
    sValidator('json', type({ body: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/conversations/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/my/conversations/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type({ 'read?': type('boolean').describe('Should the conversation be marked as read') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/counts', (c) => { throw new Error('Not implemented') })
  .post(
    '/my/curated_set/product/:product_id',
    sValidator('param', type({ product_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/curated_set/product/:product_id',
    sValidator('param', type({ product_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/feed', (c) => { throw new Error('Not implemented') })
  .get('/my/feed/customize', (c) => { throw new Error('Not implemented') })
  .get('/my/feed/grid', (c) => { throw new Error('Not implemented') })
  .get('/my/feedback/received', (c) => { throw new Error('Not implemented') })
  .get('/my/feedback/sent', (c) => { throw new Error('Not implemented') })
  .get('/my/follows', (c) => { throw new Error('Not implemented') })
  .get('/my/follows/articles', (c) => { throw new Error('Not implemented') })
  .post('/my/follows/articles', sValidator('json', type({ category_uuids: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/my/follows/brands/:slug', sValidator('param', type({ slug: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/my/follows/brands/:slug', sValidator('param', type({ slug: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/my/follows/brands/:slug', sValidator('param', type({ slug: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/my/follows/categories/:category/:subcategory',
    sValidator('param', type({ category: 'string', subcategory: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/categories/:category/:subcategory',
    sValidator('param', type({ category: 'string', subcategory: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/follows/categories/:category/:subcategory',
    sValidator('param', type({ category: 'string', subcategory: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/follows/categories/:identifier',
    sValidator('param', type({ identifier: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/categories/:identifier',
    sValidator('param', type({ identifier: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/follows/categories/:identifier',
    sValidator('param', type({ identifier: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/my/follows/categories/:uuid', sValidator('param', type({ uuid: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/my/follows/collections/:slug', sValidator('param', type({ slug: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/my/follows/collections/:slug', sValidator('param', type({ slug: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/my/follows/collections/:slug', sValidator('param', type({ slug: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/my/follows/handpicked/:slug', sValidator('param', type({ slug: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/my/follows/handpicked/:slug', sValidator('param', type({ slug: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/my/follows/handpicked/:slug', sValidator('param', type({ slug: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/my/follows/search', (c) => { throw new Error('Not implemented') })
  .post(
    '/my/follows/search',
    sValidator(
      'json',
      type({
        'accepts_gift_cards?': type('boolean').describe(
          'If true, include only items that accept gift cards',
        ),
        'accepts_payment_plans?': type('boolean').describe(
          'If true, only show items that can be purchased with a payment plan',
        ),
        'auction_price_max?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Maximum current auction price'),
        'category?': type('string').describe('Category slug from /api/categories'),
        'conditions?': type(
          "'all' | 'new' | 'b-stock' | 'used' | 'non-functioning' | 'all-but-new' | 'poor' | 'fair' | 'good' | 'very-good' | 'excellent' | 'mint'",
        ).describe(
          'Condition: all,new,b-stock,used,non-functioning,all-but-new,poor,fair,good,very-good,excellent,mint',
        ),
        'currency?': type
          .enumerated(
            'USD',
            'CAD',
            'EUR',
            'GBP',
            'AUD',
            'JPY',
            'NZD',
            'MXN',
            'DKK',
            'SEK',
            'CHF',
            'ARS',
            'BRL',
            'HKD',
            'NOK',
            'PHP',
            'PLN',
            'RUB',
          )
          .describe('The currency to be used for the price filters'),
        'decade?': type('string').describe('Decade: e.g. 1970s, early 70s'),
        'exclude_auctions?': type('boolean').describe('If true, exclude auctions'),
        'finish?': type('string').describe('Visual finish of the item, common for guitars'),
        'handmade?': type('boolean').describe('Handmade items only'),
        'item_city?': type('string').describe('City where item is located'),
        'item_country?': type('string').describe('DEPRECATED - Country code where item is located'),
        'item_region?': type('string').describe('Country code where item is located'),
        'item_state?': type('string').describe('State or region code where item is located'),
        'listing_type?': type("'auctions' | 'offers'").describe('Type of listing: auctions,offers'),
        'local_pickup?': type('boolean').describe('Only items that offer local pickup'),
        'make?': type('string[]').describe(
          'Make(s)/brand of item (e.g. Fender). Can take a single value or an array.',
        ),
        'model?': type('string').describe('Model of item (e.g. Stratocaster)'),
        'must_not?': type('string').describe(
          'Search term negation. If you want to exclude a term, add it here',
        ),
        'not_ids?': type('number.integer[]').describe(
          'Listing ID negation. If you want to exclude a listing, add it here.',
        ),
        'preferred_seller?': type('boolean').describe(
          'If true, include only items by Reverb Preferred Sellers',
        ),
        'price_max?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Maximum price of search results (USD)'),
        'price_min?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Minimum price of search results (USD)'),
        'product_type?': type('string').describe('Product type slug from /api/categories'),
        'query?': type('string').describe('Search query.'),
        'ships_to?': type('string').describe(
          'Limit search to items that ship to this country code',
        ),
        'shop?': type('string').describe('Slug of shop to search'),
        'shop_id?': type('string').describe('ID of shop to search'),
        'watchers_count_min?': type('number.integer').describe(
          'Minimum number of watchers (used to find popular items)',
        ),
        'year_max?': type('number.integer').describe('Maximum year of manufacture'),
        'year_min?': type('number.integer').describe('Minumum year of manufacture'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/follows/shops/:slug', sValidator('param', type({ slug: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/my/follows/shops/:slug', sValidator('param', type({ slug: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/my/follows/shops/:slug', sValidator('param', type({ slug: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/my/follows/:follow_id', sValidator('param', type({ follow_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/my/follows/:follow_id/alert',
    sValidator('param', type({ follow_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/follows/:follow_id/alert',
    sValidator('param', type({ follow_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/listings',
    sValidator(
      'query',
      type({
        'query?': 'string',
        'auction_price_max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'category?': 'string',
        'product_type?': 'string',
        'conditions?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'decade?': 'string',
        'finish?': 'string',
        'handmade?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'item_city?': 'string',
        'item_country?': 'string',
        'item_region?': 'string',
        'item_state?': 'string',
        'make?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'model?': 'string',
        'must_not?': 'string',
        'price_max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'price_min?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'currency?': 'string',
        'year_max?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'year_min?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'accepts_gift_cards?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'preferred_seller?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'shop?': 'string',
        'shop_id?': 'string',
        'listing_type?': 'string',
        'ships_to?': 'string',
        'exclude_auctions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'accepts_payment_plans?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'watchers_count_min?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'not_ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'local_pickup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'state?': 'string',
        'sku?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/listings/drafts',
    sValidator(
      'query',
      type({
        'query?': 'string',
        'auction_price_max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'category?': 'string',
        'product_type?': 'string',
        'conditions?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'decade?': 'string',
        'finish?': 'string',
        'handmade?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'item_city?': 'string',
        'item_country?': 'string',
        'item_region?': 'string',
        'item_state?': 'string',
        'make?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'model?': 'string',
        'must_not?': 'string',
        'price_max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'price_min?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        'currency?': 'string',
        'year_max?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'year_min?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'accepts_gift_cards?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'preferred_seller?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'shop?': 'string',
        'shop_id?': 'string',
        'listing_type?': 'string',
        'ships_to?': 'string',
        'exclude_auctions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'accepts_payment_plans?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'watchers_count_min?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'not_ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'local_pickup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/listings/negotiations',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/my/listings/:slug/state/end',
    sValidator('param', type({ slug: 'string' })),
    sValidator(
      'json',
      type({
        reason: type("'not_sold' | 'reverb_sale'").describe(
          'The reason this listing is being ended. Valid reasons: ["not_sold", "reverb_sale"].',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/lists', (c) => { throw new Error('Not implemented') })
  .get(
    '/my/negotiations/buying',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/negotiations/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/my/negotiations/:id/accept',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type({ 'message?': type('string').describe('Message to include with accepted offer') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/negotiations/:id/counter',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type({
        'country_code?': 'string',
        'layaway_terms_slug?': 'string',
        'message?': type('string').describe('Message to include with counter offer'),
        'offer_items?': type(
          type({ listing_id: 'string', price: 'string', shipping_price: 'string' }),
        ).array(),
        'price?': type({
          amount: type('string').describe(
            'The amount of money being expressed, as a POSIX-compliant decimal number',
          ),
          currency: type("'USD' | 'CAD' | 'EUR' | 'GBP' | 'AUD' | 'JPY' | 'NZD' | 'MXN'").describe(
            'The currency the money will be expressed in',
          ),
        }),
        'quantity?': 'string',
        'recipient_id?': type('string').describe(
          'ID of the recipient of the offer. Required if you are the seller pushing an offer to a buyer.',
        ),
        'region_code?': 'string',
        'shipping_price?': type({
          amount: type('string').describe(
            'The amount of money being expressed, as a POSIX-compliant decimal number',
          ),
          currency: type("'USD' | 'CAD' | 'EUR' | 'GBP' | 'AUD' | 'JPY' | 'NZD' | 'MXN'").describe(
            'The currency the money will be expressed in',
          ),
        }).describe('Shipping price (sellers only)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/my/negotiations/:id/decline', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/my/orders/awaiting_feedback', (c) => { throw new Error('Not implemented') })
  .get('/my/orders/buying/all', (c) => { throw new Error('Not implemented') })
  .get('/my/orders/buying/by_uuid/:uuid', sValidator('param', type({ uuid: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/my/orders/buying/unpaid', (c) => { throw new Error('Not implemented') })
  .get('/my/orders/buying/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/my/orders/buying/:id/mark_received',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/orders/selling/all', (c) => { throw new Error('Not implemented') })
  .get('/my/orders/selling/awaiting_shipment', (c) => { throw new Error('Not implemented') })
  .get(
    '/my/orders/selling/buyer_history/:buyer_id',
    sValidator('param', type({ buyer_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/orders/selling/by_uuid/:uuid', sValidator('param', type({ uuid: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/my/orders/selling/unpaid', (c) => { throw new Error('Not implemented') })
  .get('/my/orders/selling/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/my/orders/selling/:id/mark_picked_up',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', type({ 'date?': type('string').describe('Date the item was picked up.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/orders/selling/:id/ship',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type({
        provider: type('string').describe(
          'Shipping provider: One of UPS, USPS, FedEx, DHL Deutschland, DHLExpress, DHLGlobalMail, DHL, Canada Post, CanPar, Royal Mail, PostNL, Australia Post, EMS, La Poste - Colissimo, China Post, GLS, Parcelforce, Purolator, Interlogistica, Correos España, Ukraine Post, DPD Germany, DPD UK, DPD France, Hermes, TNT, Other',
        ),
        send_notification: type('boolean').describe(
          'Should we send an email notification to the buyer',
        ),
        tracking_number: type('string').describe(
          'Tracking number provided by the shipping provider',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/orders/selling/:order_id/refund_requests',
    sValidator('param', type({ order_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/payments/selling',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created_start_date?': 'string',
        'created_end_date?': 'string',
        'updated_start_date?': 'string',
        'updated_end_date?': 'string',
        'order_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/payments/selling/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/my/payouts', (c) => { throw new Error('Not implemented') })
  .get('/my/payouts/:id/line_items', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/my/refund_requests/selling', (c) => { throw new Error('Not implemented') })
  .put('/my/refund_requests/selling/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/my/viewed_listings', (c) => { throw new Error('Not implemented') })
  .get('/my/wishlist', (c) => { throw new Error('Not implemented') })
  .put('/my/wishlist/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/my/wishlist/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
