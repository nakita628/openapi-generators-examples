import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const myHandler = new Hono()
  .get('/my/account', (c) => { throw new Error('Not implemented') })
  .put(
    '/my/account',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currency: Schema.optionalKey(
            Schema.String.annotate({ description: 'The currency preference for the account' }),
          ),
          first_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The first name of the account holder' }),
          ),
          last_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The last name of the account holder' }),
          ),
          locale_code: Schema.optionalKey(
            Schema.String.annotate({ description: 'The locale code for the account' }),
          ),
          shipping_region_code: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The shipping region preference for the account',
            }),
          ),
          third_party_ad_data_consent: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'The privacy setting preference for the account',
            }),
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ address_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/addresses/:address_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ address_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/conversations',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          unread_only: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(24))),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/conversations',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          body: Schema.String.annotate({ description: 'The body of the message' }),
          cloudinary_photos: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'An array of cloudinary data hashes (Reverb internal use only).',
            }),
          ),
          listing_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the listing being discussed',
            }),
          ),
          recipient_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the user you are trying to contact',
            }),
          ),
          recipient_uuid: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The uuid of the user you are trying to contact',
            }),
          ),
          shop_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The id of the shop you are trying to contact' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/conversations/:conversation_id/messages',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ body: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/conversations/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/my/conversations/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          read: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Should the conversation be marked as read' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/counts', (c) => { throw new Error('Not implemented') })
  .post(
    '/my/curated_set/product/:product_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ product_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/curated_set/product/:product_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ product_id: Schema.String }))),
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
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ category_uuids: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/follows/brands/:slug',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/brands/:slug',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/follows/brands/:slug',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/follows/categories/:category/:subcategory',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ category: Schema.String, subcategory: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/categories/:category/:subcategory',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ category: Schema.String, subcategory: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/follows/categories/:category/:subcategory',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ category: Schema.String, subcategory: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/follows/categories/:identifier',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ identifier: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/categories/:identifier',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ identifier: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/follows/categories/:identifier',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ identifier: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/categories/:uuid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/follows/collections/:slug',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/collections/:slug',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/follows/collections/:slug',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/follows/handpicked/:slug',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/handpicked/:slug',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/follows/handpicked/:slug',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/follows/search', (c) => { throw new Error('Not implemented') })
  .post(
    '/my/follows/search',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accepts_gift_cards: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true, include only items that accept gift cards',
            }),
          ),
          accepts_payment_plans: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true, only show items that can be purchased with a payment plan',
            }),
          ),
          auction_price_max: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Maximum current auction price' }),
          ),
          category: Schema.optionalKey(
            Schema.String.annotate({ description: 'Category slug from /api/categories' }),
          ),
          conditions: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('all'),
              Schema.Literal('new'),
              Schema.Literal('b-stock'),
              Schema.Literal('used'),
              Schema.Literal('non-functioning'),
              Schema.Literal('all-but-new'),
              Schema.Literal('poor'),
              Schema.Literal('fair'),
              Schema.Literal('good'),
              Schema.Literal('very-good'),
              Schema.Literal('excellent'),
              Schema.Literal('mint'),
            ]).annotate({
              description:
                'Condition: all,new,b-stock,used,non-functioning,all-but-new,poor,fair,good,very-good,excellent,mint',
            }),
          ),
          currency: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({ description: 'The currency to be used for the price filters' }),
          ),
          decade: Schema.optionalKey(
            Schema.String.annotate({ description: 'Decade: e.g. 1970s, early 70s' }),
          ),
          exclude_auctions: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'If true, exclude auctions' }),
          ),
          finish: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Visual finish of the item, common for guitars',
            }),
          ),
          handmade: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Handmade items only' }),
          ),
          item_city: Schema.optionalKey(
            Schema.String.annotate({ description: 'City where item is located' }),
          ),
          item_country: Schema.optionalKey(
            Schema.String.annotate({
              description: 'DEPRECATED - Country code where item is located',
            }),
          ),
          item_region: Schema.optionalKey(
            Schema.String.annotate({ description: 'Country code where item is located' }),
          ),
          item_state: Schema.optionalKey(
            Schema.String.annotate({ description: 'State or region code where item is located' }),
          ),
          listing_type: Schema.optionalKey(
            Schema.Literals(['auctions', 'offers']).annotate({
              description: 'Type of listing: auctions,offers',
            }),
          ),
          local_pickup: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Only items that offer local pickup' }),
          ),
          make: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Make(s)/brand of item (e.g. Fender). Can take a single value or an array.',
            }),
          ),
          model: Schema.optionalKey(
            Schema.String.annotate({ description: 'Model of item (e.g. Stratocaster)' }),
          ),
          must_not: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Search term negation. If you want to exclude a term, add it here',
            }),
          ),
          not_ids: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description: 'Listing ID negation. If you want to exclude a listing, add it here.',
            }),
          ),
          preferred_seller: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true, include only items by Reverb Preferred Sellers',
            }),
          ),
          price_max: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Maximum price of search results (USD)' }),
          ),
          price_min: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Minimum price of search results (USD)' }),
          ),
          product_type: Schema.optionalKey(
            Schema.String.annotate({ description: 'Product type slug from /api/categories' }),
          ),
          query: Schema.optionalKey(Schema.String.annotate({ description: 'Search query.' })),
          ships_to: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Limit search to items that ship to this country code',
            }),
          ),
          shop: Schema.optionalKey(
            Schema.String.annotate({ description: 'Slug of shop to search' }),
          ),
          shop_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'ID of shop to search' }),
          ),
          watchers_count_min: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Minimum number of watchers (used to find popular items)',
            }),
          ),
          year_max: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Maximum year of manufacture',
            }),
          ),
          year_min: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Minumum year of manufacture',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/follows/shops/:slug',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/shops/:slug',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/follows/shops/:slug',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/follows/:follow_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ follow_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/:follow_id/alert',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ follow_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/follows/:follow_id/alert',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ follow_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/listings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          auction_price_max: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
          ),
          category: Schema.optionalKey(Schema.String),
          product_type: Schema.optionalKey(Schema.String),
          conditions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          decade: Schema.optionalKey(Schema.String),
          finish: Schema.optionalKey(Schema.String),
          handmade: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          item_city: Schema.optionalKey(Schema.String),
          item_country: Schema.optionalKey(Schema.String),
          item_region: Schema.optionalKey(Schema.String),
          item_state: Schema.optionalKey(Schema.String),
          make: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          model: Schema.optionalKey(Schema.String),
          must_not: Schema.optionalKey(Schema.String),
          price_max: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
          ),
          price_min: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
          ),
          currency: Schema.optionalKey(Schema.String),
          year_max: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          year_min: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          accepts_gift_cards: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          preferred_seller: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          shop: Schema.optionalKey(Schema.String),
          shop_id: Schema.optionalKey(Schema.String),
          listing_type: Schema.optionalKey(Schema.String),
          ships_to: Schema.optionalKey(Schema.String),
          exclude_auctions: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          accepts_payment_plans: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          watchers_count_min: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          not_ids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          local_pickup: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          state: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('live'))),
          sku: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/listings/drafts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          auction_price_max: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
          ),
          category: Schema.optionalKey(Schema.String),
          product_type: Schema.optionalKey(Schema.String),
          conditions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          decade: Schema.optionalKey(Schema.String),
          finish: Schema.optionalKey(Schema.String),
          handmade: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          item_city: Schema.optionalKey(Schema.String),
          item_country: Schema.optionalKey(Schema.String),
          item_region: Schema.optionalKey(Schema.String),
          item_state: Schema.optionalKey(Schema.String),
          make: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          model: Schema.optionalKey(Schema.String),
          must_not: Schema.optionalKey(Schema.String),
          price_max: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
          ),
          price_min: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
          ),
          currency: Schema.optionalKey(Schema.String),
          year_max: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          year_min: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          accepts_gift_cards: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          preferred_seller: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          shop: Schema.optionalKey(Schema.String),
          shop_id: Schema.optionalKey(Schema.String),
          listing_type: Schema.optionalKey(Schema.String),
          ships_to: Schema.optionalKey(Schema.String),
          exclude_auctions: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          accepts_payment_plans: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          watchers_count_min: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          not_ids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          local_pickup: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(24))),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/my/listings/:slug/state/end',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reason: Schema.Literals(['not_sold', 'reverb_sale']).annotate({
            description:
              'The reason this listing is being ended. Valid reasons: ["not_sold", "reverb_sale"].',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/lists', (c) => { throw new Error('Not implemented') })
  .get(
    '/my/negotiations/buying',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(24))),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/negotiations/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/negotiations/:id/accept',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(
            Schema.String.annotate({ description: 'Message to include with accepted offer' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/negotiations/:id/counter',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country_code: Schema.optionalKey(Schema.String),
          layaway_terms_slug: Schema.optionalKey(Schema.String),
          message: Schema.optionalKey(
            Schema.String.annotate({ description: 'Message to include with counter offer' }),
          ),
          offer_items: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                listing_id: Schema.String,
                price: Schema.String,
                shipping_price: Schema.String,
              }),
            ),
          ),
          price: Schema.optionalKey(
            Schema.Struct({
              amount: Schema.String.annotate({
                description:
                  'The amount of money being expressed, as a POSIX-compliant decimal number',
              }),
              currency: Schema.Literals([
                'USD',
                'CAD',
                'EUR',
                'GBP',
                'AUD',
                'JPY',
                'NZD',
                'MXN',
              ]).annotate({ description: 'The currency the money will be expressed in' }),
            }),
          ),
          quantity: Schema.optionalKey(Schema.String),
          recipient_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of the recipient of the offer. Required if you are the seller pushing an offer to a buyer.',
            }),
          ),
          region_code: Schema.optionalKey(Schema.String),
          shipping_price: Schema.optionalKey(
            Schema.Struct({
              amount: Schema.String.annotate({
                description:
                  'The amount of money being expressed, as a POSIX-compliant decimal number',
              }),
              currency: Schema.Literals([
                'USD',
                'CAD',
                'EUR',
                'GBP',
                'AUD',
                'JPY',
                'NZD',
                'MXN',
              ]).annotate({ description: 'The currency the money will be expressed in' }),
            }).annotate({ description: 'Shipping price (sellers only)' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/negotiations/:id/decline',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/orders/awaiting_feedback', (c) => { throw new Error('Not implemented') })
  .get('/my/orders/buying/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/my/orders/buying/by_uuid/:uuid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/orders/buying/unpaid', (c) => { throw new Error('Not implemented') })
  .get(
    '/my/orders/buying/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/orders/buying/:id/mark_received',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/orders/selling/all', (c) => { throw new Error('Not implemented') })
  .get('/my/orders/selling/awaiting_shipment', (c) => { throw new Error('Not implemented') })
  .get(
    '/my/orders/selling/buyer_history/:buyer_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ buyer_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/orders/selling/by_uuid/:uuid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/orders/selling/unpaid', (c) => { throw new Error('Not implemented') })
  .get(
    '/my/orders/selling/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/orders/selling/:id/mark_picked_up',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.optionalKey(
            Schema.String.annotate({ description: 'Date the item was picked up.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/orders/selling/:id/ship',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider: Schema.String.annotate({
            description:
              'Shipping provider: One of UPS, USPS, FedEx, DHL Deutschland, DHLExpress, DHLGlobalMail, DHL, Canada Post, CanPar, Royal Mail, PostNL, Australia Post, EMS, La Poste - Colissimo, China Post, GLS, Parcelforce, Purolator, Interlogistica, Correos España, Ukraine Post, DPD Germany, DPD UK, DPD France, Hermes, TNT, Other',
          }),
          send_notification: Schema.Boolean.annotate({
            description: 'Should we send an email notification to the buyer',
          }),
          tracking_number: Schema.String.annotate({
            description: 'Tracking number provided by the shipping provider',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/orders/selling/:order_id/refund_requests',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ order_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/payments/selling',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(24))),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          created_start_date: Schema.optionalKey(Schema.String),
          created_end_date: Schema.optionalKey(Schema.String),
          updated_start_date: Schema.optionalKey(Schema.String),
          updated_end_date: Schema.optionalKey(Schema.String),
          order_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/payments/selling/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/payouts', (c) => { throw new Error('Not implemented') })
  .get(
    '/my/payouts/:id/line_items',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/refund_requests/selling', (c) => { throw new Error('Not implemented') })
  .put(
    '/my/refund_requests/selling/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/my/viewed_listings', (c) => { throw new Error('Not implemented') })
  .get('/my/wishlist', (c) => { throw new Error('Not implemented') })
  .put(
    '/my/wishlist/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/wishlist/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
