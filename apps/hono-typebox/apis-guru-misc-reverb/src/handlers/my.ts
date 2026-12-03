import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const myHandler = new Hono()
  .get('/my/account', (c) => { throw new Error('Not implemented') })
  .put(
    '/my/account',
    tbValidator(
      'json',
      Type.Object({
        currency: Type.Optional(
          Type.String({ description: 'The currency preference for the account' }),
        ),
        first_name: Type.Optional(
          Type.String({ description: 'The first name of the account holder' }),
        ),
        last_name: Type.Optional(
          Type.String({ description: 'The last name of the account holder' }),
        ),
        locale_code: Type.Optional(Type.String({ description: 'The locale code for the account' })),
        shipping_region_code: Type.Optional(
          Type.String({ description: 'The shipping region preference for the account' }),
        ),
        third_party_ad_data_consent: Type.Optional(
          Type.Boolean({ description: 'The privacy setting preference for the account' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/addresses', (c) => { throw new Error('Not implemented') })
  .post('/my/addresses', (c) => { throw new Error('Not implemented') })
  .put(
    '/my/addresses/:address_id',
    tbValidator('param', Type.Object({ address_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/addresses/:address_id',
    tbValidator('param', Type.Object({ address_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/conversations',
    tbValidator(
      'query',
      Type.Object({
        search: Type.Optional(Type.String()),
        unread_only: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '24' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/conversations',
    tbValidator(
      'json',
      Type.Object({
        body: Type.String({ description: 'The body of the message' }),
        cloudinary_photos: Type.Optional(
          Type.Array(Type.String(), {
            description: 'An array of cloudinary data hashes (Reverb internal use only).',
          }),
        ),
        listing_id: Type.Optional(
          Type.Integer({ description: 'The id of the listing being discussed' }),
        ),
        recipient_id: Type.Optional(
          Type.Integer({ description: 'The id of the user you are trying to contact' }),
        ),
        recipient_uuid: Type.Optional(
          Type.String({ description: 'The uuid of the user you are trying to contact' }),
        ),
        shop_id: Type.Optional(
          Type.String({ description: 'The id of the shop you are trying to contact' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/conversations/:conversation_id/messages',
    tbValidator('param', Type.Object({ conversation_id: Type.String() })),
    tbValidator('json', Type.Object({ body: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/conversations/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/my/conversations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        read: Type.Optional(
          Type.Boolean({ description: 'Should the conversation be marked as read' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/counts', (c) => { throw new Error('Not implemented') })
  .post(
    '/my/curated_set/product/:product_id',
    tbValidator('param', Type.Object({ product_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/curated_set/product/:product_id',
    tbValidator('param', Type.Object({ product_id: Type.String() })),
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
    tbValidator('json', Type.Object({ category_uuids: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/follows/brands/:slug',
    tbValidator('param', Type.Object({ slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/brands/:slug',
    tbValidator('param', Type.Object({ slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/follows/brands/:slug',
    tbValidator('param', Type.Object({ slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/follows/categories/:category/:subcategory',
    tbValidator('param', Type.Object({ category: Type.String(), subcategory: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/categories/:category/:subcategory',
    tbValidator('param', Type.Object({ category: Type.String(), subcategory: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/follows/categories/:category/:subcategory',
    tbValidator('param', Type.Object({ category: Type.String(), subcategory: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/follows/categories/:identifier',
    tbValidator('param', Type.Object({ identifier: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/categories/:identifier',
    tbValidator('param', Type.Object({ identifier: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/follows/categories/:identifier',
    tbValidator('param', Type.Object({ identifier: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/categories/:uuid',
    tbValidator('param', Type.Object({ uuid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/follows/collections/:slug',
    tbValidator('param', Type.Object({ slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/collections/:slug',
    tbValidator('param', Type.Object({ slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/follows/collections/:slug',
    tbValidator('param', Type.Object({ slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/follows/handpicked/:slug',
    tbValidator('param', Type.Object({ slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/handpicked/:slug',
    tbValidator('param', Type.Object({ slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/follows/handpicked/:slug',
    tbValidator('param', Type.Object({ slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/follows/search', (c) => { throw new Error('Not implemented') })
  .post(
    '/my/follows/search',
    tbValidator(
      'json',
      Type.Object({
        accepts_gift_cards: Type.Optional(
          Type.Boolean({ description: 'If true, include only items that accept gift cards' }),
        ),
        accepts_payment_plans: Type.Optional(
          Type.Boolean({
            description: 'If true, only show items that can be purchased with a payment plan',
          }),
        ),
        auction_price_max: Type.Optional(
          Type.Number({ description: 'Maximum current auction price' }),
        ),
        category: Type.Optional(Type.String({ description: 'Category slug from /api/categories' })),
        conditions: Type.Optional(
          Type.Union(
            [
              Type.Literal('all'),
              Type.Literal('new'),
              Type.Literal('b-stock'),
              Type.Literal('used'),
              Type.Literal('non-functioning'),
              Type.Literal('all-but-new'),
              Type.Literal('poor'),
              Type.Literal('fair'),
              Type.Literal('good'),
              Type.Literal('very-good'),
              Type.Literal('excellent'),
              Type.Literal('mint'),
            ],
            {
              description:
                'Condition: all,new,b-stock,used,non-functioning,all-but-new,poor,fair,good,very-good,excellent,mint',
            },
          ),
        ),
        currency: Type.Optional(
          Type.Union(
            [
              Type.Literal('USD'),
              Type.Literal('CAD'),
              Type.Literal('EUR'),
              Type.Literal('GBP'),
              Type.Literal('AUD'),
              Type.Literal('JPY'),
              Type.Literal('NZD'),
              Type.Literal('MXN'),
              Type.Literal('DKK'),
              Type.Literal('SEK'),
              Type.Literal('CHF'),
              Type.Literal('ARS'),
              Type.Literal('BRL'),
              Type.Literal('HKD'),
              Type.Literal('NOK'),
              Type.Literal('PHP'),
              Type.Literal('PLN'),
              Type.Literal('RUB'),
            ],
            { description: 'The currency to be used for the price filters' },
          ),
        ),
        decade: Type.Optional(Type.String({ description: 'Decade: e.g. 1970s, early 70s' })),
        exclude_auctions: Type.Optional(Type.Boolean({ description: 'If true, exclude auctions' })),
        finish: Type.Optional(
          Type.String({ description: 'Visual finish of the item, common for guitars' }),
        ),
        handmade: Type.Optional(Type.Boolean({ description: 'Handmade items only' })),
        item_city: Type.Optional(Type.String({ description: 'City where item is located' })),
        item_country: Type.Optional(
          Type.String({ description: 'DEPRECATED - Country code where item is located' }),
        ),
        item_region: Type.Optional(
          Type.String({ description: 'Country code where item is located' }),
        ),
        item_state: Type.Optional(
          Type.String({ description: 'State or region code where item is located' }),
        ),
        listing_type: Type.Optional(
          Type.Union([Type.Literal('auctions'), Type.Literal('offers')], {
            description: 'Type of listing: auctions,offers',
          }),
        ),
        local_pickup: Type.Optional(
          Type.Boolean({ description: 'Only items that offer local pickup' }),
        ),
        make: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'Make(s)/brand of item (e.g. Fender). Can take a single value or an array.',
          }),
        ),
        model: Type.Optional(Type.String({ description: 'Model of item (e.g. Stratocaster)' })),
        must_not: Type.Optional(
          Type.String({
            description: 'Search term negation. If you want to exclude a term, add it here',
          }),
        ),
        not_ids: Type.Optional(
          Type.Array(Type.Integer(), {
            description: 'Listing ID negation. If you want to exclude a listing, add it here.',
          }),
        ),
        preferred_seller: Type.Optional(
          Type.Boolean({ description: 'If true, include only items by Reverb Preferred Sellers' }),
        ),
        price_max: Type.Optional(
          Type.Number({ description: 'Maximum price of search results (USD)' }),
        ),
        price_min: Type.Optional(
          Type.Number({ description: 'Minimum price of search results (USD)' }),
        ),
        product_type: Type.Optional(
          Type.String({ description: 'Product type slug from /api/categories' }),
        ),
        query: Type.Optional(Type.String({ description: 'Search query.' })),
        ships_to: Type.Optional(
          Type.String({ description: 'Limit search to items that ship to this country code' }),
        ),
        shop: Type.Optional(Type.String({ description: 'Slug of shop to search' })),
        shop_id: Type.Optional(Type.String({ description: 'ID of shop to search' })),
        watchers_count_min: Type.Optional(
          Type.Integer({ description: 'Minimum number of watchers (used to find popular items)' }),
        ),
        year_max: Type.Optional(Type.Integer({ description: 'Maximum year of manufacture' })),
        year_min: Type.Optional(Type.Integer({ description: 'Minumum year of manufacture' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/follows/shops/:slug',
    tbValidator('param', Type.Object({ slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/shops/:slug',
    tbValidator('param', Type.Object({ slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/follows/shops/:slug',
    tbValidator('param', Type.Object({ slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/follows/:follow_id',
    tbValidator('param', Type.Object({ follow_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/:follow_id/alert',
    tbValidator('param', Type.Object({ follow_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/follows/:follow_id/alert',
    tbValidator('param', Type.Object({ follow_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/listings',
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String()),
        auction_price_max: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        category: Type.Optional(Type.String()),
        product_type: Type.Optional(Type.String()),
        conditions: Type.Optional(Type.Array(Type.String())),
        decade: Type.Optional(Type.String()),
        finish: Type.Optional(Type.String()),
        handmade: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        item_city: Type.Optional(Type.String()),
        item_country: Type.Optional(Type.String()),
        item_region: Type.Optional(Type.String()),
        item_state: Type.Optional(Type.String()),
        make: Type.Optional(Type.Array(Type.String())),
        model: Type.Optional(Type.String()),
        must_not: Type.Optional(Type.String()),
        price_max: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        price_min: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        currency: Type.Optional(Type.String()),
        year_max: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        year_min: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        accepts_gift_cards: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        preferred_seller: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        shop: Type.Optional(Type.String()),
        shop_id: Type.Optional(Type.String()),
        listing_type: Type.Optional(Type.String()),
        ships_to: Type.Optional(Type.String()),
        exclude_auctions: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        accepts_payment_plans: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        watchers_count_min: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        not_ids: Type.Optional(Type.Array(Type.String())),
        local_pickup: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        state: Type.Optional(Type.String({ default: 'live' })),
        sku: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/listings/drafts',
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String()),
        auction_price_max: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        category: Type.Optional(Type.String()),
        product_type: Type.Optional(Type.String()),
        conditions: Type.Optional(Type.Array(Type.String())),
        decade: Type.Optional(Type.String()),
        finish: Type.Optional(Type.String()),
        handmade: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        item_city: Type.Optional(Type.String()),
        item_country: Type.Optional(Type.String()),
        item_region: Type.Optional(Type.String()),
        item_state: Type.Optional(Type.String()),
        make: Type.Optional(Type.Array(Type.String())),
        model: Type.Optional(Type.String()),
        must_not: Type.Optional(Type.String()),
        price_max: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        price_min: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        currency: Type.Optional(Type.String()),
        year_max: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        year_min: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        accepts_gift_cards: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        preferred_seller: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        shop: Type.Optional(Type.String()),
        shop_id: Type.Optional(Type.String()),
        listing_type: Type.Optional(Type.String()),
        ships_to: Type.Optional(Type.String()),
        exclude_auctions: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        accepts_payment_plans: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        watchers_count_min: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        not_ids: Type.Optional(Type.Array(Type.String())),
        local_pickup: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/listings/negotiations',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '24' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/my/listings/:slug/state/end',
    tbValidator('param', Type.Object({ slug: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        reason: Type.Union([Type.Literal('not_sold'), Type.Literal('reverb_sale')], {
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
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '24' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/negotiations/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/my/negotiations/:id/accept',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        message: Type.Optional(
          Type.String({ description: 'Message to include with accepted offer' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/negotiations/:id/counter',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        country_code: Type.Optional(Type.String()),
        layaway_terms_slug: Type.Optional(Type.String()),
        message: Type.Optional(
          Type.String({ description: 'Message to include with counter offer' }),
        ),
        offer_items: Type.Optional(
          Type.Array(
            Type.Object({
              listing_id: Type.String(),
              price: Type.String(),
              shipping_price: Type.String(),
            }),
          ),
        ),
        price: Type.Optional(
          Type.Object({
            amount: Type.String({
              description:
                'The amount of money being expressed, as a POSIX-compliant decimal number',
            }),
            currency: Type.Union(
              [
                Type.Literal('USD'),
                Type.Literal('CAD'),
                Type.Literal('EUR'),
                Type.Literal('GBP'),
                Type.Literal('AUD'),
                Type.Literal('JPY'),
                Type.Literal('NZD'),
                Type.Literal('MXN'),
              ],
              { description: 'The currency the money will be expressed in' },
            ),
          }),
        ),
        quantity: Type.Optional(Type.String()),
        recipient_id: Type.Optional(
          Type.String({
            description:
              'ID of the recipient of the offer. Required if you are the seller pushing an offer to a buyer.',
          }),
        ),
        region_code: Type.Optional(Type.String()),
        shipping_price: Type.Optional(
          Type.Object(
            {
              amount: Type.String({
                description:
                  'The amount of money being expressed, as a POSIX-compliant decimal number',
              }),
              currency: Type.Union(
                [
                  Type.Literal('USD'),
                  Type.Literal('CAD'),
                  Type.Literal('EUR'),
                  Type.Literal('GBP'),
                  Type.Literal('AUD'),
                  Type.Literal('JPY'),
                  Type.Literal('NZD'),
                  Type.Literal('MXN'),
                ],
                { description: 'The currency the money will be expressed in' },
              ),
            },
            { description: 'Shipping price (sellers only)' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/negotiations/:id/decline',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/orders/awaiting_feedback', (c) => { throw new Error('Not implemented') })
  .get('/my/orders/buying/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/my/orders/buying/by_uuid/:uuid',
    tbValidator('param', Type.Object({ uuid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/orders/buying/unpaid', (c) => { throw new Error('Not implemented') })
  .get('/my/orders/buying/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/my/orders/buying/:id/mark_received',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/orders/selling/all', (c) => { throw new Error('Not implemented') })
  .get('/my/orders/selling/awaiting_shipment', (c) => { throw new Error('Not implemented') })
  .get(
    '/my/orders/selling/buyer_history/:buyer_id',
    tbValidator('param', Type.Object({ buyer_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/orders/selling/by_uuid/:uuid',
    tbValidator('param', Type.Object({ uuid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/orders/selling/unpaid', (c) => { throw new Error('Not implemented') })
  .get(
    '/my/orders/selling/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/orders/selling/:id/mark_picked_up',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        date: Type.Optional(Type.String({ description: 'Date the item was picked up.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/orders/selling/:id/ship',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        provider: Type.String({
          description:
            'Shipping provider: One of UPS, USPS, FedEx, DHL Deutschland, DHLExpress, DHLGlobalMail, DHL, Canada Post, CanPar, Royal Mail, PostNL, Australia Post, EMS, La Poste - Colissimo, China Post, GLS, Parcelforce, Purolator, Interlogistica, Correos España, Ukraine Post, DPD Germany, DPD UK, DPD France, Hermes, TNT, Other',
        }),
        send_notification: Type.Boolean({
          description: 'Should we send an email notification to the buyer',
        }),
        tracking_number: Type.String({
          description: 'Tracking number provided by the shipping provider',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/orders/selling/:order_id/refund_requests',
    tbValidator('param', Type.Object({ order_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/payments/selling',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '24' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        created_start_date: Type.Optional(Type.String()),
        created_end_date: Type.Optional(Type.String()),
        updated_start_date: Type.Optional(Type.String()),
        updated_end_date: Type.Optional(Type.String()),
        order_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/payments/selling/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/payouts', (c) => { throw new Error('Not implemented') })
  .get(
    '/my/payouts/:id/line_items',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/refund_requests/selling', (c) => { throw new Error('Not implemented') })
  .put(
    '/my/refund_requests/selling/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/viewed_listings', (c) => { throw new Error('Not implemented') })
  .get('/my/wishlist', (c) => { throw new Error('Not implemented') })
  .put('/my/wishlist/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete('/my/wishlist/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
