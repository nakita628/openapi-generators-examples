import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const myHandler = new Hono()
  .get(
    '/my/account',
    describeRoute({
      description: 'Get account details',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_profile'] }],
      summary: 'Get account details',
      tags: ['my'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/my/account',
    describeRoute({
      description: 'Update account details',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_profile'] }],
      summary: 'Update account details',
      tags: ['my'],
    }),
    validator(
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
  .get(
    '/my/addresses',
    describeRoute({
      description: 'See all addresses in your address book',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_profile'] }],
      summary: 'See all addresses in your address book',
      tags: ['my'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/addresses',
    describeRoute({
      description: 'Create a new address in your address book',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_profile'] }],
      summary: 'Create a new address in your address book',
      tags: ['my'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/my/addresses/:address_id',
    describeRoute({
      description: 'Update an existing address in your address book',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_profile'] }],
      summary: 'Update an existing address in your address book',
      tags: ['my'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ address_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/addresses/:address_id',
    describeRoute({
      description: 'Delete an existing address in your address book',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_profile'] }],
      summary: 'Delete an existing address in your address book',
      tags: ['my'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ address_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/conversations',
    describeRoute({
      description: 'Get a list of your conversations',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_messages'] }],
      summary: 'Get a list of your conversations',
      tags: ['my'],
    }),
    validator(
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
    describeRoute({
      description: 'Start a conversation',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_messages'] }],
      summary: 'Start a conversation',
      tags: ['my'],
    }),
    validator(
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
    describeRoute({
      description: 'Send a message',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_messages'] }],
      summary: 'Send a message',
      tags: ['my'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({ body: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/conversations/:id',
    describeRoute({
      description:
        'Display conversation details with messages in natural time order (oldest to newest)',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_messages'] }],
      summary:
        'Display conversation details with messages in natural time order (oldest to newest)',
      tags: ['my'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/my/conversations/:id',
    describeRoute({
      description: 'Mark a conversation read/unread',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_messages'] }],
      summary: 'Mark a conversation read/unread',
      tags: ['my'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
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
  .get(
    '/my/counts',
    describeRoute({
      description: 'Get your actionable status counts',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_profile'] }],
      summary: 'Get your actionable status counts',
      tags: ['my'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/curated_set/product/:product_id',
    describeRoute({ responses: { default: { description: 'Unexpected error' } }, tags: ['my'] }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ product_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/curated_set/product/:product_id',
    describeRoute({ responses: { default: { description: 'Unexpected error' } }, tags: ['my'] }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ product_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/feed',
    describeRoute({
      description: 'Get listings from your feed',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_lists'] }],
      summary: 'Get listings from your feed',
      tags: ['my'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/feed/customize',
    describeRoute({
      description: 'get your feed customization options',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_lists'] }],
      summary: 'get your feed customization options',
      tags: ['my'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/feed/grid',
    describeRoute({
      description: 'get your feed',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_lists'] }],
      summary: 'get your feed',
      tags: ['my'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/feedback/received',
    describeRoute({
      description: 'List of received feedback',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_feedback'] }],
      summary: 'List of received feedback',
      tags: ['my'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/feedback/sent',
    describeRoute({
      description: 'List of sent feedback',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_feedback'] }],
      summary: 'List of sent feedback',
      tags: ['my'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/follows',
    describeRoute({
      description: 'See what the user is following',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_lists'] }],
      summary: 'See what the user is following',
      tags: ['my'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/follows/articles',
    describeRoute({
      description: "Returns a user's ArticleCategoryFollows",
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_lists'] }],
      summary: "Returns a user's ArticleCategoryFollows",
      tags: ['my'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/articles',
    describeRoute({
      description: "Set a user's ArticleCategoryFollows",
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_lists'] }],
      summary: "Set a user's ArticleCategoryFollows",
      tags: ['my'],
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({ category_uuids: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/follows/brands/:slug',
    describeRoute({
      description: 'Follow status for a brand',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_lists'] }],
      summary: 'Follow status for a brand',
      tags: ['my'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/brands/:slug',
    describeRoute({
      description: 'Follow a brand',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_lists'] }],
      summary: 'Follow a brand',
      tags: ['my'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/follows/brands/:slug',
    describeRoute({
      description: 'Unfollow a brand',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_lists'] }],
      summary: 'Unfollow a brand',
      tags: ['my'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/follows/categories/:category/:subcategory',
    describeRoute({
      description: 'Follow status for a subcategory',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_lists'] }],
      summary: 'Follow status for a subcategory',
      tags: ['my'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ category: Schema.String, subcategory: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/categories/:category/:subcategory',
    describeRoute({
      description: 'Follow a subcategory',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_lists'] }],
      summary: 'Follow a subcategory',
      tags: ['my'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ category: Schema.String, subcategory: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/follows/categories/:category/:subcategory',
    describeRoute({
      description: 'Unfollow a subcategory',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_lists'] }],
      summary: 'Unfollow a subcategory',
      tags: ['my'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ category: Schema.String, subcategory: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/follows/categories/:identifier',
    describeRoute({
      description: 'Follow status for a category',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_lists'] }],
      summary: 'Follow status for a category',
      tags: ['my'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ identifier: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/categories/:identifier',
    describeRoute({
      description: 'Follow a category',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_lists'] }],
      summary: 'Follow a category',
      tags: ['my'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ identifier: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/follows/categories/:identifier',
    describeRoute({
      description: 'Unfollow a category',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_lists'] }],
      summary: 'Unfollow a category',
      tags: ['my'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ identifier: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/categories/:uuid',
    describeRoute({
      description: 'Follow a category',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_lists'] }],
      summary: 'Follow a category',
      tags: ['my'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/follows/collections/:slug',
    describeRoute({
      description: 'Follow status for a collection',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_lists'] }],
      summary: 'Follow status for a collection',
      tags: ['my'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/collections/:slug',
    describeRoute({
      description: 'Follow a collection',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_lists'] }],
      summary: 'Follow a collection',
      tags: ['my'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/follows/collections/:slug',
    describeRoute({
      description: 'Unfollow a collection',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_lists'] }],
      summary: 'Unfollow a collection',
      tags: ['my'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/follows/handpicked/:slug',
    describeRoute({
      description: 'Follow status for a handpicked collection',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_lists'] }],
      summary: 'Follow status for a handpicked collection',
      tags: ['my'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/handpicked/:slug',
    describeRoute({
      description: 'Follow a handpicked collection',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_lists'] }],
      summary: 'Follow a handpicked collection',
      tags: ['my'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/follows/handpicked/:slug',
    describeRoute({
      description: 'Unfollow a handpicked collection',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_lists'] }],
      summary: 'Unfollow a handpicked collection',
      tags: ['my'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/follows/search',
    describeRoute({
      description: 'Follow status for a search',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_lists'] }],
      summary: 'Follow status for a search',
      tags: ['my'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/search',
    describeRoute({
      description: 'Follow a search',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_lists'] }],
      summary: 'Follow a search',
      tags: ['my'],
    }),
    validator(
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
    describeRoute({
      description: 'Follow status for a shop',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_lists'] }],
      summary: 'Follow status for a shop',
      tags: ['my'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/shops/:slug',
    describeRoute({
      description: 'Follow a shop',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_lists'] }],
      summary: 'Follow a shop',
      tags: ['my'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/follows/shops/:slug',
    describeRoute({
      description: 'Unfollow a shop',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_lists'] }],
      summary: 'Unfollow a shop',
      tags: ['my'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/follows/:follow_id',
    describeRoute({
      description: 'Delete a follow',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_lists'] }],
      summary: 'Delete a follow',
      tags: ['my'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ follow_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/:follow_id/alert',
    describeRoute({ responses: { default: { description: 'Unexpected error' } }, tags: ['my'] }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ follow_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/follows/:follow_id/alert',
    describeRoute({ responses: { default: { description: 'Unexpected error' } }, tags: ['my'] }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ follow_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/listings',
    describeRoute({
      description:
        'Retrieve a list of live listings for the seller. To search all listings specify state=all',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_listings'] }],
      summary:
        'Retrieve a list of live listings for the seller. To search all listings specify state=all',
      tags: ['my'],
    }),
    validator(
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
    describeRoute({
      description: 'Retrieve a list your draft listings',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_listings'] }],
      summary: 'Retrieve a list your draft listings',
      tags: ['my'],
    }),
    validator(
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
    describeRoute({
      description: 'Get a list of active negotiations as a seller',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_offers'] }],
      summary: 'Get a list of active negotiations as a seller',
      tags: ['my'],
    }),
    validator(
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
    describeRoute({
      description: 'End a listing',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_listings'] }],
      summary: 'End a listing',
      tags: ['my'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    validator(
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
  .get(
    '/my/lists',
    describeRoute({
      description: 'Get a list of your lists (wishlist, watch list, etc)',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_lists'] }],
      summary: 'Get a list of your lists (wishlist, watch list, etc)',
      tags: ['my'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/negotiations/buying',
    describeRoute({
      description: 'Get a list of active negotiations as a buyer',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_offers'] }],
      summary: 'Get a list of active negotiations as a buyer',
      tags: ['my'],
    }),
    validator(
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
    describeRoute({
      description: 'Get offer details',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_offers'] }],
      summary: 'Get offer details',
      tags: ['my'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/negotiations/:id/accept',
    describeRoute({
      description: 'Accept an offer',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_offers'] }],
      summary: 'Accept an offer',
      tags: ['my'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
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
    describeRoute({
      description: 'Counter an offer',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_offers'] }],
      summary: 'Counter an offer',
      tags: ['my'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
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
    describeRoute({
      description: 'Decline an offer',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_offers'] }],
      summary: 'Decline an offer',
      tags: ['my'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/orders/awaiting_feedback',
    describeRoute({
      description: 'List of orders that need feedback',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_feedback'] }],
      summary: 'List of orders that need feedback',
      tags: ['my'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/orders/buying/all',
    describeRoute({
      description: 'Returns all orders, newest first.',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_orders'] }],
      summary: 'Returns all orders, newest first.',
      tags: ['my'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/orders/buying/by_uuid/:uuid',
    describeRoute({ responses: { default: { description: 'Unexpected error' } }, tags: ['my'] }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/orders/buying/unpaid',
    describeRoute({
      description: 'Returns unpaid orders, newest first.',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_orders'] }],
      summary: 'Returns unpaid orders, newest first.',
      tags: ['my'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/orders/buying/:id',
    describeRoute({
      description: 'Returns order details for a buyer',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_orders'] }],
      summary: 'Returns order details for a buyer',
      tags: ['my'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/orders/buying/:id/mark_received',
    describeRoute({
      description: 'Marks an order as received by the buyer',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_orders'] }],
      summary: 'Marks an order as received by the buyer',
      tags: ['my'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/orders/selling/all',
    describeRoute({
      description: 'Get all seller orders, newest first.',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_orders'] }],
      summary: 'Get all seller orders, newest first.',
      tags: ['my'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/orders/selling/awaiting_shipment',
    describeRoute({
      description: 'Get unpaid seller orders, newest first.',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_orders'] }],
      summary: 'Get unpaid seller orders, newest first.',
      tags: ['my'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/orders/selling/buyer_history/:buyer_id',
    describeRoute({
      description: 'See previous orders from buyer',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_orders'] }],
      summary: 'See previous orders from buyer',
      tags: ['my'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ buyer_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/orders/selling/by_uuid/:uuid',
    describeRoute({ responses: { default: { description: 'Unexpected error' } }, tags: ['my'] }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/orders/selling/unpaid',
    describeRoute({
      description: 'Get unpaid seller orders, newest first.',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_orders'] }],
      summary: 'Get unpaid seller orders, newest first.',
      tags: ['my'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/orders/selling/:id',
    describeRoute({
      description: 'Returns order details for a seller',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_orders'] }],
      summary: 'Returns order details for a seller',
      tags: ['my'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/orders/selling/:id/mark_picked_up',
    describeRoute({
      description: 'Marks an order as picked up',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_orders'] }],
      summary: 'Marks an order as picked up',
      tags: ['my'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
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
    describeRoute({
      description: 'Marks an order as shipped',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_orders'] }],
      summary: 'Marks an order as shipped',
      tags: ['my'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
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
    describeRoute({
      description: 'Initiate a refund for a sold order',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_orders'] }],
      summary: 'Initiate a refund for a sold order',
      tags: ['my'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ order_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/payments/selling',
    describeRoute({
      description: 'Get payments',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_orders'] }],
      summary: 'Get payments',
      tags: ['my'],
    }),
    validator(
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
    describeRoute({
      description: 'Get payment',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_orders'] }],
      summary: 'Get payment',
      tags: ['my'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/payouts',
    describeRoute({
      description: 'Get a list of payouts',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_payouts'] }],
      summary: 'Get a list of payouts',
      tags: ['my'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/payouts/:id/line_items',
    describeRoute({
      description: 'Read the line items of a payout',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_payouts'] }],
      summary: 'Read the line items of a payout',
      tags: ['my'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/refund_requests/selling',
    describeRoute({
      description: 'Get a list of refund requests as a seller',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_orders'] }],
      summary: 'Get a list of refund requests as a seller',
      tags: ['my'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/my/refund_requests/selling/:id',
    describeRoute({
      description: 'Update a refund request for a sold order',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_orders'] }],
      summary: 'Update a refund request for a sold order',
      tags: ['my'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/viewed_listings',
    describeRoute({
      description: 'Get a list of your recently viewed listings.',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_lists'] }],
      summary: 'Get a list of your recently viewed listings.',
      tags: ['my'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/wishlist',
    describeRoute({
      description: 'Get a list of wishlisted items',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_lists'] }],
      summary: 'Get a list of wishlisted items',
      tags: ['my'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/my/wishlist/:id',
    describeRoute({
      description: 'Add a listing to your wishlist',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_lists'] }],
      summary: 'Add a listing to your wishlist',
      tags: ['my'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/wishlist/:id',
    describeRoute({
      description: 'Remove a listing from your wishlist',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_lists'] }],
      summary: 'Remove a listing from your wishlist',
      tags: ['my'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
