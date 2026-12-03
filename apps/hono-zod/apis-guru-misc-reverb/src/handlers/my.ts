import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const myHandler = new Hono()
  .get('/my/account', (c) => { throw new Error('Not implemented') })
  .put(
    '/my/account',
    sValidator(
      'json',
      z.object({
        currency: z
          .string()
          .meta({ description: 'The currency preference for the account' })
          .exactOptional(),
        first_name: z
          .string()
          .meta({ description: 'The first name of the account holder' })
          .exactOptional(),
        last_name: z
          .string()
          .meta({ description: 'The last name of the account holder' })
          .exactOptional(),
        locale_code: z
          .string()
          .meta({ description: 'The locale code for the account' })
          .exactOptional(),
        shipping_region_code: z
          .string()
          .meta({ description: 'The shipping region preference for the account' })
          .exactOptional(),
        third_party_ad_data_consent: z
          .boolean()
          .meta({ description: 'The privacy setting preference for the account' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/addresses', (c) => { throw new Error('Not implemented') })
  .post('/my/addresses', (c) => { throw new Error('Not implemented') })
  .put(
    '/my/addresses/:address_id',
    sValidator('param', z.object({ address_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/addresses/:address_id',
    sValidator('param', z.object({ address_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/conversations',
    sValidator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        unread_only: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(24)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/conversations',
    sValidator(
      'json',
      z.object({
        body: z.string().meta({ description: 'The body of the message' }),
        cloudinary_photos: z
          .array(z.string())
          .meta({ description: 'An array of cloudinary data hashes (Reverb internal use only).' })
          .exactOptional(),
        listing_id: z
          .int()
          .meta({ description: 'The id of the listing being discussed' })
          .exactOptional(),
        recipient_id: z
          .int()
          .meta({ description: 'The id of the user you are trying to contact' })
          .exactOptional(),
        recipient_uuid: z
          .string()
          .meta({ description: 'The uuid of the user you are trying to contact' })
          .exactOptional(),
        shop_id: z
          .string()
          .meta({ description: 'The id of the shop you are trying to contact' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/conversations/:conversation_id/messages',
    sValidator('param', z.object({ conversation_id: z.string() })),
    sValidator('json', z.object({ body: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/conversations/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/my/conversations/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({
        read: z
          .boolean()
          .meta({ description: 'Should the conversation be marked as read' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/counts', (c) => { throw new Error('Not implemented') })
  .post(
    '/my/curated_set/product/:product_id',
    sValidator('param', z.object({ product_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/curated_set/product/:product_id',
    sValidator('param', z.object({ product_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/feed', (c) => { throw new Error('Not implemented') })
  .get('/my/feed/customize', (c) => { throw new Error('Not implemented') })
  .get('/my/feed/grid', (c) => { throw new Error('Not implemented') })
  .get('/my/feedback/received', (c) => { throw new Error('Not implemented') })
  .get('/my/feedback/sent', (c) => { throw new Error('Not implemented') })
  .get('/my/follows', (c) => { throw new Error('Not implemented') })
  .get('/my/follows/articles', (c) => { throw new Error('Not implemented') })
  .post(
    '/my/follows/articles',
    sValidator('json', z.object({ category_uuids: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/follows/brands/:slug', sValidator('param', z.object({ slug: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/my/follows/brands/:slug', sValidator('param', z.object({ slug: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/my/follows/brands/:slug',
    sValidator('param', z.object({ slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/follows/categories/:category/:subcategory',
    sValidator('param', z.object({ category: z.string(), subcategory: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/categories/:category/:subcategory',
    sValidator('param', z.object({ category: z.string(), subcategory: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/follows/categories/:category/:subcategory',
    sValidator('param', z.object({ category: z.string(), subcategory: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/follows/categories/:identifier',
    sValidator('param', z.object({ identifier: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/categories/:identifier',
    sValidator('param', z.object({ identifier: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/follows/categories/:identifier',
    sValidator('param', z.object({ identifier: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/categories/:uuid',
    sValidator('param', z.object({ uuid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/follows/collections/:slug',
    sValidator('param', z.object({ slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/collections/:slug',
    sValidator('param', z.object({ slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/follows/collections/:slug',
    sValidator('param', z.object({ slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/follows/handpicked/:slug',
    sValidator('param', z.object({ slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/handpicked/:slug',
    sValidator('param', z.object({ slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/follows/handpicked/:slug',
    sValidator('param', z.object({ slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/follows/search', (c) => { throw new Error('Not implemented') })
  .post(
    '/my/follows/search',
    sValidator(
      'json',
      z.object({
        accepts_gift_cards: z
          .boolean()
          .meta({ description: 'If true, include only items that accept gift cards' })
          .exactOptional(),
        accepts_payment_plans: z
          .boolean()
          .meta({
            description: 'If true, only show items that can be purchased with a payment plan',
          })
          .exactOptional(),
        auction_price_max: z
          .float32()
          .meta({ description: 'Maximum current auction price' })
          .exactOptional(),
        category: z
          .string()
          .meta({ description: 'Category slug from /api/categories' })
          .exactOptional(),
        conditions: z
          .union([
            z.literal('all'),
            z.literal('new'),
            z.literal('b-stock'),
            z.literal('used'),
            z.literal('non-functioning'),
            z.literal('all-but-new'),
            z.literal('poor'),
            z.literal('fair'),
            z.literal('good'),
            z.literal('very-good'),
            z.literal('excellent'),
            z.literal('mint'),
          ])
          .meta({
            description:
              'Condition: all,new,b-stock,used,non-functioning,all-but-new,poor,fair,good,very-good,excellent,mint',
          })
          .exactOptional(),
        currency: z
          .enum([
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
          ])
          .meta({ description: 'The currency to be used for the price filters' })
          .exactOptional(),
        decade: z.string().meta({ description: 'Decade: e.g. 1970s, early 70s' }).exactOptional(),
        exclude_auctions: z
          .boolean()
          .meta({ description: 'If true, exclude auctions' })
          .exactOptional(),
        finish: z
          .string()
          .meta({ description: 'Visual finish of the item, common for guitars' })
          .exactOptional(),
        handmade: z.boolean().meta({ description: 'Handmade items only' }).exactOptional(),
        item_city: z.string().meta({ description: 'City where item is located' }).exactOptional(),
        item_country: z
          .string()
          .meta({ description: 'DEPRECATED - Country code where item is located' })
          .exactOptional(),
        item_region: z
          .string()
          .meta({ description: 'Country code where item is located' })
          .exactOptional(),
        item_state: z
          .string()
          .meta({ description: 'State or region code where item is located' })
          .exactOptional(),
        listing_type: z
          .enum(['auctions', 'offers'])
          .meta({ description: 'Type of listing: auctions,offers' })
          .exactOptional(),
        local_pickup: z
          .boolean()
          .meta({ description: 'Only items that offer local pickup' })
          .exactOptional(),
        make: z
          .array(z.string())
          .meta({
            description:
              'Make(s)/brand of item (e.g. Fender). Can take a single value or an array.',
          })
          .exactOptional(),
        model: z
          .string()
          .meta({ description: 'Model of item (e.g. Stratocaster)' })
          .exactOptional(),
        must_not: z
          .string()
          .meta({ description: 'Search term negation. If you want to exclude a term, add it here' })
          .exactOptional(),
        not_ids: z
          .array(z.int())
          .meta({
            description: 'Listing ID negation. If you want to exclude a listing, add it here.',
          })
          .exactOptional(),
        preferred_seller: z
          .boolean()
          .meta({ description: 'If true, include only items by Reverb Preferred Sellers' })
          .exactOptional(),
        price_max: z
          .float32()
          .meta({ description: 'Maximum price of search results (USD)' })
          .exactOptional(),
        price_min: z
          .float32()
          .meta({ description: 'Minimum price of search results (USD)' })
          .exactOptional(),
        product_type: z
          .string()
          .meta({ description: 'Product type slug from /api/categories' })
          .exactOptional(),
        query: z.string().meta({ description: 'Search query.' }).exactOptional(),
        ships_to: z
          .string()
          .meta({ description: 'Limit search to items that ship to this country code' })
          .exactOptional(),
        shop: z.string().meta({ description: 'Slug of shop to search' }).exactOptional(),
        shop_id: z.string().meta({ description: 'ID of shop to search' }).exactOptional(),
        watchers_count_min: z
          .int()
          .meta({ description: 'Minimum number of watchers (used to find popular items)' })
          .exactOptional(),
        year_max: z.int().meta({ description: 'Maximum year of manufacture' }).exactOptional(),
        year_min: z.int().meta({ description: 'Minumum year of manufacture' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/follows/shops/:slug', sValidator('param', z.object({ slug: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/my/follows/shops/:slug', sValidator('param', z.object({ slug: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/my/follows/shops/:slug', sValidator('param', z.object({ slug: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/my/follows/:follow_id',
    sValidator('param', z.object({ follow_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/:follow_id/alert',
    sValidator('param', z.object({ follow_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/follows/:follow_id/alert',
    sValidator('param', z.object({ follow_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/listings',
    sValidator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        auction_price_max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        category: z.string().exactOptional(),
        product_type: z.string().exactOptional(),
        conditions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        decade: z.string().exactOptional(),
        finish: z.string().exactOptional(),
        handmade: z.stringbool().exactOptional(),
        item_city: z.string().exactOptional(),
        item_country: z.string().exactOptional(),
        item_region: z.string().exactOptional(),
        item_state: z.string().exactOptional(),
        make: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        model: z.string().exactOptional(),
        must_not: z.string().exactOptional(),
        price_max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        price_min: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        currency: z.string().exactOptional(),
        year_max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        year_min: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        accepts_gift_cards: z.stringbool().exactOptional(),
        preferred_seller: z.stringbool().exactOptional(),
        shop: z.string().exactOptional(),
        shop_id: z.string().exactOptional(),
        listing_type: z.string().exactOptional(),
        ships_to: z.string().exactOptional(),
        exclude_auctions: z.stringbool().exactOptional(),
        accepts_payment_plans: z.stringbool().exactOptional(),
        watchers_count_min: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        not_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        local_pickup: z.stringbool().exactOptional(),
        state: z.string().default('live').exactOptional(),
        sku: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/listings/drafts',
    sValidator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        auction_price_max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        category: z.string().exactOptional(),
        product_type: z.string().exactOptional(),
        conditions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        decade: z.string().exactOptional(),
        finish: z.string().exactOptional(),
        handmade: z.stringbool().exactOptional(),
        item_city: z.string().exactOptional(),
        item_country: z.string().exactOptional(),
        item_region: z.string().exactOptional(),
        item_state: z.string().exactOptional(),
        make: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        model: z.string().exactOptional(),
        must_not: z.string().exactOptional(),
        price_max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        price_min: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        currency: z.string().exactOptional(),
        year_max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        year_min: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        accepts_gift_cards: z.stringbool().exactOptional(),
        preferred_seller: z.stringbool().exactOptional(),
        shop: z.string().exactOptional(),
        shop_id: z.string().exactOptional(),
        listing_type: z.string().exactOptional(),
        ships_to: z.string().exactOptional(),
        exclude_auctions: z.stringbool().exactOptional(),
        accepts_payment_plans: z.stringbool().exactOptional(),
        watchers_count_min: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        not_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        local_pickup: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/listings/negotiations',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(24)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/my/listings/:slug/state/end',
    sValidator('param', z.object({ slug: z.string() })),
    sValidator(
      'json',
      z.object({
        reason: z
          .enum(['not_sold', 'reverb_sale'])
          .meta({
            description:
              'The reason this listing is being ended. Valid reasons: ["not_sold", "reverb_sale"].',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/lists', (c) => { throw new Error('Not implemented') })
  .get(
    '/my/negotiations/buying',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(24)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/negotiations/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/my/negotiations/:id/accept',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({
        message: z
          .string()
          .meta({ description: 'Message to include with accepted offer' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/negotiations/:id/counter',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({
        country_code: z.string().exactOptional(),
        layaway_terms_slug: z.string().exactOptional(),
        message: z
          .string()
          .meta({ description: 'Message to include with counter offer' })
          .exactOptional(),
        offer_items: z
          .array(
            z.object({ listing_id: z.string(), price: z.string(), shipping_price: z.string() }),
          )
          .exactOptional(),
        price: z
          .object({
            amount: z
              .string()
              .meta({
                description:
                  'The amount of money being expressed, as a POSIX-compliant decimal number',
              }),
            currency: z
              .enum(['USD', 'CAD', 'EUR', 'GBP', 'AUD', 'JPY', 'NZD', 'MXN'])
              .meta({ description: 'The currency the money will be expressed in' }),
          })
          .exactOptional(),
        quantity: z.string().exactOptional(),
        recipient_id: z
          .string()
          .meta({
            description:
              'ID of the recipient of the offer. Required if you are the seller pushing an offer to a buyer.',
          })
          .exactOptional(),
        region_code: z.string().exactOptional(),
        shipping_price: z
          .object({
            amount: z
              .string()
              .meta({
                description:
                  'The amount of money being expressed, as a POSIX-compliant decimal number',
              }),
            currency: z
              .enum(['USD', 'CAD', 'EUR', 'GBP', 'AUD', 'JPY', 'NZD', 'MXN'])
              .meta({ description: 'The currency the money will be expressed in' }),
          })
          .meta({ description: 'Shipping price (sellers only)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/negotiations/:id/decline',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/orders/awaiting_feedback', (c) => { throw new Error('Not implemented') })
  .get('/my/orders/buying/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/my/orders/buying/by_uuid/:uuid',
    sValidator('param', z.object({ uuid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/orders/buying/unpaid', (c) => { throw new Error('Not implemented') })
  .get('/my/orders/buying/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/my/orders/buying/:id/mark_received',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/orders/selling/all', (c) => { throw new Error('Not implemented') })
  .get('/my/orders/selling/awaiting_shipment', (c) => { throw new Error('Not implemented') })
  .get(
    '/my/orders/selling/buyer_history/:buyer_id',
    sValidator('param', z.object({ buyer_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/orders/selling/by_uuid/:uuid',
    sValidator('param', z.object({ uuid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/orders/selling/unpaid', (c) => { throw new Error('Not implemented') })
  .get('/my/orders/selling/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/my/orders/selling/:id/mark_picked_up',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({
        date: z.string().meta({ description: 'Date the item was picked up.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/orders/selling/:id/ship',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({
        provider: z
          .string()
          .meta({
            description:
              'Shipping provider: One of UPS, USPS, FedEx, DHL Deutschland, DHLExpress, DHLGlobalMail, DHL, Canada Post, CanPar, Royal Mail, PostNL, Australia Post, EMS, La Poste - Colissimo, China Post, GLS, Parcelforce, Purolator, Interlogistica, Correos España, Ukraine Post, DPD Germany, DPD UK, DPD France, Hermes, TNT, Other',
          }),
        send_notification: z
          .boolean()
          .meta({ description: 'Should we send an email notification to the buyer' }),
        tracking_number: z
          .string()
          .meta({ description: 'Tracking number provided by the shipping provider' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/orders/selling/:order_id/refund_requests',
    sValidator('param', z.object({ order_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/payments/selling',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(24)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        created_start_date: z.string().exactOptional(),
        created_end_date: z.string().exactOptional(),
        updated_start_date: z.string().exactOptional(),
        updated_end_date: z.string().exactOptional(),
        order_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/payments/selling/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/my/payouts', (c) => { throw new Error('Not implemented') })
  .get('/my/payouts/:id/line_items', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/my/refund_requests/selling', (c) => { throw new Error('Not implemented') })
  .put(
    '/my/refund_requests/selling/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/viewed_listings', (c) => { throw new Error('Not implemented') })
  .get('/my/wishlist', (c) => { throw new Error('Not implemented') })
  .put('/my/wishlist/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/my/wishlist/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
