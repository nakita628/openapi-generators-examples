import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const myHandler = new Hono()
  .get('/my/account', (c) => { throw new Error('Not implemented') })
  .put(
    '/my/account',
    sValidator(
      'json',
      v.partial(
        v.object({
          currency: v.pipe(v.string(), v.description('The currency preference for the account')),
          first_name: v.pipe(v.string(), v.description('The first name of the account holder')),
          last_name: v.pipe(v.string(), v.description('The last name of the account holder')),
          locale_code: v.pipe(v.string(), v.description('The locale code for the account')),
          shipping_region_code: v.pipe(
            v.string(),
            v.description('The shipping region preference for the account'),
          ),
          third_party_ad_data_consent: v.pipe(
            v.boolean(),
            v.description('The privacy setting preference for the account'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/addresses', (c) => { throw new Error('Not implemented') })
  .post('/my/addresses', (c) => { throw new Error('Not implemented') })
  .put(
    '/my/addresses/:address_id',
    sValidator('param', v.object({ address_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/addresses/:address_id',
    sValidator('param', v.object({ address_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/conversations',
    sValidator(
      'query',
      v.object({
        search: v.optional(v.string()),
        unread_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '24',
          ),
          v.metadata({ default: 24 }),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/conversations',
    sValidator(
      'json',
      v.object({
        body: v.pipe(v.string(), v.description('The body of the message')),
        cloudinary_photos: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('An array of cloudinary data hashes (Reverb internal use only).'),
          ),
        ),
        listing_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the listing being discussed'),
          ),
        ),
        recipient_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the user you are trying to contact'),
          ),
        ),
        recipient_uuid: v.optional(
          v.pipe(v.string(), v.description('The uuid of the user you are trying to contact')),
        ),
        shop_id: v.optional(
          v.pipe(v.string(), v.description('The id of the shop you are trying to contact')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/conversations/:conversation_id/messages',
    sValidator('param', v.object({ conversation_id: v.string() })),
    sValidator('json', v.object({ body: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/conversations/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/my/conversations/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          read: v.pipe(v.boolean(), v.description('Should the conversation be marked as read')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/counts', (c) => { throw new Error('Not implemented') })
  .post(
    '/my/curated_set/product/:product_id',
    sValidator('param', v.object({ product_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/curated_set/product/:product_id',
    sValidator('param', v.object({ product_id: v.string() })),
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
    sValidator('json', v.object({ category_uuids: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/follows/brands/:slug', sValidator('param', v.object({ slug: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/my/follows/brands/:slug', sValidator('param', v.object({ slug: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/my/follows/brands/:slug',
    sValidator('param', v.object({ slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/follows/categories/:category/:subcategory',
    sValidator('param', v.object({ category: v.string(), subcategory: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/categories/:category/:subcategory',
    sValidator('param', v.object({ category: v.string(), subcategory: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/follows/categories/:category/:subcategory',
    sValidator('param', v.object({ category: v.string(), subcategory: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/follows/categories/:identifier',
    sValidator('param', v.object({ identifier: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/categories/:identifier',
    sValidator('param', v.object({ identifier: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/follows/categories/:identifier',
    sValidator('param', v.object({ identifier: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/categories/:uuid',
    sValidator('param', v.object({ uuid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/follows/collections/:slug',
    sValidator('param', v.object({ slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/collections/:slug',
    sValidator('param', v.object({ slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/follows/collections/:slug',
    sValidator('param', v.object({ slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/follows/handpicked/:slug',
    sValidator('param', v.object({ slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/handpicked/:slug',
    sValidator('param', v.object({ slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/follows/handpicked/:slug',
    sValidator('param', v.object({ slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/follows/search', (c) => { throw new Error('Not implemented') })
  .post(
    '/my/follows/search',
    sValidator(
      'json',
      v.partial(
        v.object({
          accepts_gift_cards: v.pipe(
            v.boolean(),
            v.description('If true, include only items that accept gift cards'),
          ),
          accepts_payment_plans: v.pipe(
            v.boolean(),
            v.description('If true, only show items that can be purchased with a payment plan'),
          ),
          auction_price_max: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Maximum current auction price'),
          ),
          category: v.pipe(v.string(), v.description('Category slug from /api/categories')),
          conditions: v.pipe(
            v.union([
              v.literal('all'),
              v.literal('new'),
              v.literal('b-stock'),
              v.literal('used'),
              v.literal('non-functioning'),
              v.literal('all-but-new'),
              v.literal('poor'),
              v.literal('fair'),
              v.literal('good'),
              v.literal('very-good'),
              v.literal('excellent'),
              v.literal('mint'),
            ]),
            v.description(
              'Condition: all,new,b-stock,used,non-functioning,all-but-new,poor,fair,good,very-good,excellent,mint',
            ),
          ),
          currency: v.pipe(
            v.picklist([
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
            ]),
            v.description('The currency to be used for the price filters'),
          ),
          decade: v.pipe(v.string(), v.description('Decade: e.g. 1970s, early 70s')),
          exclude_auctions: v.pipe(v.boolean(), v.description('If true, exclude auctions')),
          finish: v.pipe(
            v.string(),
            v.description('Visual finish of the item, common for guitars'),
          ),
          handmade: v.pipe(v.boolean(), v.description('Handmade items only')),
          item_city: v.pipe(v.string(), v.description('City where item is located')),
          item_country: v.pipe(
            v.string(),
            v.description('DEPRECATED - Country code where item is located'),
          ),
          item_region: v.pipe(v.string(), v.description('Country code where item is located')),
          item_state: v.pipe(
            v.string(),
            v.description('State or region code where item is located'),
          ),
          listing_type: v.pipe(
            v.picklist(['auctions', 'offers']),
            v.description('Type of listing: auctions,offers'),
          ),
          local_pickup: v.pipe(v.boolean(), v.description('Only items that offer local pickup')),
          make: v.pipe(
            v.array(v.string()),
            v.description(
              'Make(s)/brand of item (e.g. Fender). Can take a single value or an array.',
            ),
          ),
          model: v.pipe(v.string(), v.description('Model of item (e.g. Stratocaster)')),
          must_not: v.pipe(
            v.string(),
            v.description('Search term negation. If you want to exclude a term, add it here'),
          ),
          not_ids: v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.description('Listing ID negation. If you want to exclude a listing, add it here.'),
          ),
          preferred_seller: v.pipe(
            v.boolean(),
            v.description('If true, include only items by Reverb Preferred Sellers'),
          ),
          price_max: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Maximum price of search results (USD)'),
          ),
          price_min: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Minimum price of search results (USD)'),
          ),
          product_type: v.pipe(v.string(), v.description('Product type slug from /api/categories')),
          query: v.pipe(v.string(), v.description('Search query.')),
          ships_to: v.pipe(
            v.string(),
            v.description('Limit search to items that ship to this country code'),
          ),
          shop: v.pipe(v.string(), v.description('Slug of shop to search')),
          shop_id: v.pipe(v.string(), v.description('ID of shop to search')),
          watchers_count_min: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Minimum number of watchers (used to find popular items)'),
          ),
          year_max: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum year of manufacture'),
          ),
          year_min: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Minumum year of manufacture'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/follows/shops/:slug', sValidator('param', v.object({ slug: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/my/follows/shops/:slug', sValidator('param', v.object({ slug: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/my/follows/shops/:slug', sValidator('param', v.object({ slug: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/my/follows/:follow_id',
    sValidator('param', v.object({ follow_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/:follow_id/alert',
    sValidator('param', v.object({ follow_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/follows/:follow_id/alert',
    sValidator('param', v.object({ follow_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/listings',
    sValidator(
      'query',
      v.object({
        query: v.optional(v.string()),
        auction_price_max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        category: v.optional(v.string()),
        product_type: v.optional(v.string()),
        conditions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        decade: v.optional(v.string()),
        finish: v.optional(v.string()),
        handmade: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        item_city: v.optional(v.string()),
        item_country: v.optional(v.string()),
        item_region: v.optional(v.string()),
        item_state: v.optional(v.string()),
        make: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        model: v.optional(v.string()),
        must_not: v.optional(v.string()),
        price_max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        price_min: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        currency: v.optional(v.string()),
        year_max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        year_min: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        accepts_gift_cards: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        preferred_seller: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        shop: v.optional(v.string()),
        shop_id: v.optional(v.string()),
        listing_type: v.optional(v.string()),
        ships_to: v.optional(v.string()),
        exclude_auctions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        accepts_payment_plans: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        watchers_count_min: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        not_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        local_pickup: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        state: v.optional(v.string(), 'live'),
        sku: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/listings/drafts',
    sValidator(
      'query',
      v.partial(
        v.object({
          query: v.string(),
          auction_price_max: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          category: v.string(),
          product_type: v.string(),
          conditions: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          decade: v.string(),
          finish: v.string(),
          handmade: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          item_city: v.string(),
          item_country: v.string(),
          item_region: v.string(),
          item_state: v.string(),
          make: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          model: v.string(),
          must_not: v.string(),
          price_max: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          price_min: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          currency: v.string(),
          year_max: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          year_min: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          accepts_gift_cards: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          preferred_seller: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          shop: v.string(),
          shop_id: v.string(),
          listing_type: v.string(),
          ships_to: v.string(),
          exclude_auctions: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          accepts_payment_plans: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          watchers_count_min: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          not_ids: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          local_pickup: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/listings/negotiations',
    sValidator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '24',
          ),
          v.metadata({ default: 24 }),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/my/listings/:slug/state/end',
    sValidator('param', v.object({ slug: v.string() })),
    sValidator(
      'json',
      v.object({
        reason: v.pipe(
          v.picklist(['not_sold', 'reverb_sale']),
          v.description(
            'The reason this listing is being ended. Valid reasons: ["not_sold", "reverb_sale"].',
          ),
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '24',
          ),
          v.metadata({ default: 24 }),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/negotiations/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/my/negotiations/:id/accept',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          message: v.pipe(v.string(), v.description('Message to include with accepted offer')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/negotiations/:id/counter',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          country_code: v.string(),
          layaway_terms_slug: v.string(),
          message: v.pipe(v.string(), v.description('Message to include with counter offer')),
          offer_items: v.array(
            v.object({ listing_id: v.string(), price: v.string(), shipping_price: v.string() }),
          ),
          price: v.object({
            amount: v.pipe(
              v.string(),
              v.description(
                'The amount of money being expressed, as a POSIX-compliant decimal number',
              ),
            ),
            currency: v.pipe(
              v.picklist(['USD', 'CAD', 'EUR', 'GBP', 'AUD', 'JPY', 'NZD', 'MXN']),
              v.description('The currency the money will be expressed in'),
            ),
          }),
          quantity: v.string(),
          recipient_id: v.pipe(
            v.string(),
            v.description(
              'ID of the recipient of the offer. Required if you are the seller pushing an offer to a buyer.',
            ),
          ),
          region_code: v.string(),
          shipping_price: v.pipe(
            v.object({
              amount: v.pipe(
                v.string(),
                v.description(
                  'The amount of money being expressed, as a POSIX-compliant decimal number',
                ),
              ),
              currency: v.pipe(
                v.picklist(['USD', 'CAD', 'EUR', 'GBP', 'AUD', 'JPY', 'NZD', 'MXN']),
                v.description('The currency the money will be expressed in'),
              ),
            }),
            v.description('Shipping price (sellers only)'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/negotiations/:id/decline',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/orders/awaiting_feedback', (c) => { throw new Error('Not implemented') })
  .get('/my/orders/buying/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/my/orders/buying/by_uuid/:uuid',
    sValidator('param', v.object({ uuid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/orders/buying/unpaid', (c) => { throw new Error('Not implemented') })
  .get('/my/orders/buying/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/my/orders/buying/:id/mark_received',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/orders/selling/all', (c) => { throw new Error('Not implemented') })
  .get('/my/orders/selling/awaiting_shipment', (c) => { throw new Error('Not implemented') })
  .get(
    '/my/orders/selling/buyer_history/:buyer_id',
    sValidator('param', v.object({ buyer_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/orders/selling/by_uuid/:uuid',
    sValidator('param', v.object({ uuid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/orders/selling/unpaid', (c) => { throw new Error('Not implemented') })
  .get('/my/orders/selling/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/my/orders/selling/:id/mark_picked_up',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({ date: v.pipe(v.string(), v.description('Date the item was picked up.')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/orders/selling/:id/ship',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.object({
        provider: v.pipe(
          v.string(),
          v.description(
            'Shipping provider: One of UPS, USPS, FedEx, DHL Deutschland, DHLExpress, DHLGlobalMail, DHL, Canada Post, CanPar, Royal Mail, PostNL, Australia Post, EMS, La Poste - Colissimo, China Post, GLS, Parcelforce, Purolator, Interlogistica, Correos España, Ukraine Post, DPD Germany, DPD UK, DPD France, Hermes, TNT, Other',
          ),
        ),
        send_notification: v.pipe(
          v.boolean(),
          v.description('Should we send an email notification to the buyer'),
        ),
        tracking_number: v.pipe(
          v.string(),
          v.description('Tracking number provided by the shipping provider'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/orders/selling/:order_id/refund_requests',
    sValidator('param', v.object({ order_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/payments/selling',
    sValidator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '24',
          ),
          v.metadata({ default: 24 }),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        created_start_date: v.optional(v.string()),
        created_end_date: v.optional(v.string()),
        updated_start_date: v.optional(v.string()),
        updated_end_date: v.optional(v.string()),
        order_id: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/payments/selling/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/my/payouts', (c) => { throw new Error('Not implemented') })
  .get('/my/payouts/:id/line_items', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/my/refund_requests/selling', (c) => { throw new Error('Not implemented') })
  .put(
    '/my/refund_requests/selling/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/viewed_listings', (c) => { throw new Error('Not implemented') })
  .get('/my/wishlist', (c) => { throw new Error('Not implemented') })
  .put('/my/wishlist/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/my/wishlist/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
