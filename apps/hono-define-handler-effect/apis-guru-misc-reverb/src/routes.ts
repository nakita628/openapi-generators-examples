import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const Oauth2SecurityScheme = {
  flows: {
    clientCredentials: {
      scopes: {
        public: '',
        read_feedback: '*Originally missing*',
        read_listings: '*Originally missing*',
        read_lists: '*Originally missing*',
        read_messages: '*Originally missing*',
        read_offers: '*Originally missing*',
        read_orders: '*Originally missing*',
        read_payouts: '*Originally missing*',
        read_profile: '*Originally missing*',
        write_feedback: '*Originally missing*',
        write_listings: '*Originally missing*',
        write_listings_for_others: '*Originally missing*',
        write_lists: '*Originally missing*',
        write_messages: '*Originally missing*',
        write_offers: '*Originally missing*',
        write_orders: '*Originally missing*',
        write_profile: '*Originally missing*',
        write_reviews: '*Originally missing*',
      },
      tokenUrl: 'https://reverb.com/oauth/token',
    },
  },
  type: 'oauth2',
}

export const BodyRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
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
    },
  },
  description: 'the content of the request',
}
export const Body2RequestBody = {
  content: { 'application/json': { schema: Schema.Struct({ body: Schema.String }) } },
  description: 'the content of the request',
}
export const Body3RequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        message: Schema.optionalKey(
          Schema.String.annotate({ description: 'Message to include with counter offer' }),
        ),
        price: Schema.String.annotate({ description: 'Offer price' }),
        shipping_price: Schema.optionalKey(
          Schema.String.annotate({ description: 'Shipping price (sellers only)' }),
        ),
      }),
    },
  },
  description: 'the content of the request',
}

export const getArticlesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
      query: Schema.optionalKey(Schema.String),
      exclude_featured: Schema.optionalKey(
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
})

export const getArticlesCategoriesHandler = defineHandler({})

export const getCategoriesHandler = defineHandler({})

export const getCategoriesFlatHandler = defineHandler({})

export const getCategoriesTaxonomyHandler = defineHandler({})

export const getCategoriesProductTypeCategoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ product_type: Schema.String, category: Schema.String }),
  ),
})

export const getCategoriesUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String })),
})

export const getComparisonShoppingPagesHandler = defineHandler({})

export const getComparisonShoppingPagesFindHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      slug: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getComparisonShoppingPagesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getComparisonShoppingPagesIdListingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      condition: Schema.String,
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
})

export const getComparisonShoppingPagesIdReviewsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postConversationsConversationIdOfferHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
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
            description: 'The amount of money being expressed, as a POSIX-compliant decimal number',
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
            description: 'The amount of money being expressed, as a POSIX-compliant decimal number',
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
})

export const postConversationsIdOfferHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.optionalKey(
        Schema.String.annotate({ description: 'Message to include with counter offer' }),
      ),
      price: Schema.String.annotate({ description: 'Offer price' }),
      shipping_price: Schema.optionalKey(
        Schema.String.annotate({ description: 'Shipping price (sellers only)' }),
      ),
    }),
  ),
})

export const getCountriesHandler = defineHandler({})

export const getCspsHandler = defineHandler({})

export const getCspsCategoriesHandler = defineHandler({})

export const getCspsFindHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      slug: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCspsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getCuratedSetsSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
})

export const getCurrenciesDisplayHandler = defineHandler({})

export const getCurrenciesListingHandler = defineHandler({})

export const getFeedbackFeedbackIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ feedback_id: Schema.String })),
})

export const getHandpickedSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      category: Schema.optionalKey(Schema.String),
      product_type: Schema.optionalKey(Schema.String),
      conditions: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
})

export const getListingConditionsHandler = defineHandler({})

export const getListingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      category: Schema.optionalKey(Schema.String),
      product_type: Schema.optionalKey(Schema.String),
      conditions: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
})

export const postListingsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      categories: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            uuid: Schema.optionalKey(
              Schema.String.annotate({ description: 'UUID of the category for this listing.' }),
            ),
          }),
        ),
      ),
      condition: Schema.optionalKey(
        Schema.Struct({
          uuid: Schema.Literals([
            'fbf35668-96a0-4baa-bcde-ab18d6b1b329',
            '6a9dfcad-600b-46c8-9e08-ce6e5057921e',
            '98777886-76d0-44c8-865e-bb40e669e934',
            'f7a3f48c-972a-44c6-b01a-0cd27488d3f6',
            'ae4d9114-1bd7-4ec5-a4ba-6653af5ac84d',
            'df268ad1-c462-4ba6-b6db-e007e23922ea',
            'ac5b9c1e-dc78-466d-b0b3-7cf712967a48',
            '6db7df88-293b-4017-a1c1-cdb5e599fa1a',
            '9225283f-60c2-4413-ad18-1f5eba7a856f',
            '7c3f45de-2ae0-4c81-8400-fdb6b1d74890',
          ]).annotate({ description: 'Condition UUID' }),
        }).annotate({ description: 'Condition' }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Product description. Please keep formatting to a minimum.',
        }),
      ),
      exclusive_channel: Schema.optionalKey(
        Schema.Literals(['seller_site', 'reverb', 'none']).annotate({
          description:
            "Currently for users of seller sites only, this allows you to have a listing available only to your seller site by setting this to 'seller_site'",
        }),
      ),
      finish: Schema.optionalKey(
        Schema.String.annotate({ description: "Finish, e.g. 'Sunburst'" }),
      ),
      has_inventory: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Set true if selling more than one' }),
      ),
      inventory: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Number of items available for sale. Reverb will increment and decrement automatically.',
        }),
      ),
      location: Schema.optionalKey(
        Schema.Struct({
          country_code: Schema.optionalKey(Schema.String.annotate({ description: 'Ex: US' })),
          locality: Schema.optionalKey(Schema.String.annotate({ description: 'Ex: Chicago' })),
          region: Schema.optionalKey(Schema.String.annotate({ description: 'Ex: IL' })),
        }),
      ),
      make: Schema.optionalKey(Schema.String.annotate({ description: 'ex: Fender, Gibson' })),
      model: Schema.optionalKey(Schema.String.annotate({ description: 'ex: Stratocaster, SG' })),
      multi_item: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Specifies if the listing is a bundle of multiple individual items',
        }),
      ),
      offers_enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the listing accepts negotiated offers (default: true)',
        }),
      ),
      origin_country_code: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Country of origin/manufacture, ISO code (e.g: US)',
        }),
      ),
      photos: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: "An array of image URLs. Ex: ['http://my.site.com/image.jpg']",
        }),
      ),
      preorder_info: Schema.optionalKey(
        Schema.Struct({
          lead_time: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The amount of time before the item will be ready to ship. When lead_time is submitted it is converted into days and added to the current date to produce `estimated_ship_date` in the response body of the request.',
            }),
          ),
          lead_time_unit: Schema.Literals(['days', 'weeks']).annotate({
            description: 'The unit of time which lead_time is measured in',
          }),
          ship_date: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The date the item will be available to ship. In the response body of the request, `estimated_ship_date`, will be the same as ship_date. Date must be ISO8601 format - e.g: 2015-04-09T10:52:23-00:00.',
            }),
          ),
        }).annotate({
          description:
            'Create or update a preorder listing. Requires opt-in. Please contact sales@reverb.com if you would like to activate this feature.',
        }),
      ),
      price: Schema.optionalKey(
        Schema.Struct({
          amount: Schema.String.annotate({
            description: 'The amount of money being expressed, as a POSIX-compliant decimal number',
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
      prop_65_warning: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "If your listing contains chemicals that are required to be reported under California Prop 65, please provide your warning statement. We will add the required 'Warning' label and link to California's information page, so you only need to provide the body of the warning. For more information, see https://www.p65warnings.ca.gov/new-proposition-65-warnings",
        }),
      ),
      publish: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Publish your listing if draft' }),
      ),
      seller: Schema.optionalKey(
        Schema.Struct({ paypal_email: Schema.optionalKey(Schema.String) }),
      ),
      seller_cost: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Cost of goods in your currency as a POSIX-compliant decimal number (internal use only, not shown to buyers)',
        }),
      ),
      shipping: Schema.optionalKey(
        Schema.Struct({
          local: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'True if you offer local pickup' }),
          ),
          rates: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                rate: Schema.optionalKey(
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
                region_code: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Country code or subregion/superregion code. Full list of codes at /api/shipping/regions',
                  }),
                ),
              }),
            ).annotate({ description: 'List of shipping rates. Set to null to clear rates.' }),
          ),
        }),
      ),
      shipping_profile_id: Schema.optionalKey(
        Schema.String.annotate({ description: "id of a shop's shipping profile" }),
      ),
      shipping_profile_name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'DEPRECATED, please use shipping_profile_id. Name of a shipping profile',
        }),
      ),
      sku: Schema.optionalKey(
        Schema.String.annotate({ description: 'Unique identifier for product' }),
      ),
      sold_as_is: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'This item is sold As-Is and cannot be returned' }),
      ),
      storage_location: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Internal note used by sellers to back reference their catalog system when entering a listing',
        }),
      ),
      tax_exempt: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Listing is exempt from taxes / VAT' }),
      ),
      title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of your listing' })),
      upc: Schema.optionalKey(Schema.String.annotate({ description: 'Valid UPC code' })),
      upc_does_not_apply: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'True if a brand new product has no UPC code, ie for a handmade or custom item',
        }),
      ),
      videos: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({ link: Schema.String.annotate({ description: 'Valid YouTube url' }) }),
        ).annotate({ description: 'List of YouTube video urls. Note: ONLY ONE ALLOWED' }),
      ),
      year: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Supports many formats. Ex: 1979, mid-70s, late 90s',
        }),
      ),
    }),
  ),
})

export const getListingsAllHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      category: Schema.optionalKey(Schema.String),
      product_type: Schema.optionalKey(Schema.String),
      conditions: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
})

export const getListingsFacetsSellerLocationHandler = defineHandler({})

export const getListingsIdNegotiationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postListingsIdOfferHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.optionalKey(
        Schema.String.annotate({ description: 'Message to include with counter offer' }),
      ),
      price: Schema.String.annotate({ description: 'Offer price' }),
      shipping_price: Schema.optionalKey(
        Schema.String.annotate({ description: 'Shipping price (sellers only)' }),
      ),
    }),
  ),
})

export const getListingsListingIdBumpHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ listing_id: Schema.String })),
})

export const postListingsListingIdBumpBudgetTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ listing_id: Schema.String, budget_type: Schema.String }),
  ),
})

export const postListingsListingIdConversationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ listing_id: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Struct({ body: Schema.String })),
})

export const getListingsListingIdImagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ listing_id: Schema.String })),
})

export const deleteListingsListingIdImagesImageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ listing_id: Schema.String, image_id: Schema.String }),
  ),
})

export const getListingsListingIdSalesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ listing_id: Schema.String })),
})

export const getListingsSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
})

export const putListingsSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      categories: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            uuid: Schema.optionalKey(
              Schema.String.annotate({ description: 'UUID of the category for this listing.' }),
            ),
          }),
        ),
      ),
      condition: Schema.optionalKey(
        Schema.Struct({
          uuid: Schema.Literals([
            'fbf35668-96a0-4baa-bcde-ab18d6b1b329',
            '6a9dfcad-600b-46c8-9e08-ce6e5057921e',
            '98777886-76d0-44c8-865e-bb40e669e934',
            'f7a3f48c-972a-44c6-b01a-0cd27488d3f6',
            'ae4d9114-1bd7-4ec5-a4ba-6653af5ac84d',
            'df268ad1-c462-4ba6-b6db-e007e23922ea',
            'ac5b9c1e-dc78-466d-b0b3-7cf712967a48',
            '6db7df88-293b-4017-a1c1-cdb5e599fa1a',
            '9225283f-60c2-4413-ad18-1f5eba7a856f',
            '7c3f45de-2ae0-4c81-8400-fdb6b1d74890',
          ]).annotate({ description: 'Condition UUID' }),
        }).annotate({ description: 'Condition' }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Product description. Please keep formatting to a minimum.',
        }),
      ),
      exclusive_channel: Schema.optionalKey(
        Schema.Literals(['seller_site', 'reverb', 'none']).annotate({
          description:
            "Currently for users of seller sites only, this allows you to have a listing available only to your seller site by setting this to 'seller_site'",
        }),
      ),
      finish: Schema.optionalKey(
        Schema.String.annotate({ description: "Finish, e.g. 'Sunburst'" }),
      ),
      has_inventory: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Set true if selling more than one' }),
      ),
      inventory: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Number of items available for sale. Reverb will increment and decrement automatically.',
        }),
      ),
      location: Schema.optionalKey(
        Schema.Struct({
          country_code: Schema.optionalKey(Schema.String.annotate({ description: 'Ex: US' })),
          locality: Schema.optionalKey(Schema.String.annotate({ description: 'Ex: Chicago' })),
          region: Schema.optionalKey(Schema.String.annotate({ description: 'Ex: IL' })),
        }),
      ),
      make: Schema.optionalKey(Schema.String.annotate({ description: 'ex: Fender, Gibson' })),
      model: Schema.optionalKey(Schema.String.annotate({ description: 'ex: Stratocaster, SG' })),
      multi_item: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Specifies if the listing is a bundle of multiple individual items',
        }),
      ),
      offers_enabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the listing accepts negotiated offers (default: true)',
        }),
      ),
      origin_country_code: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Country of origin/manufacture, ISO code (e.g: US)',
        }),
      ),
      photos: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: "An array of image URLs. Ex: ['http://my.site.com/image.jpg']",
        }),
      ),
      preorder_info: Schema.optionalKey(
        Schema.Struct({
          lead_time: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The amount of time before the item will be ready to ship. When lead_time is submitted it is converted into days and added to the current date to produce `estimated_ship_date` in the response body of the request.',
            }),
          ),
          lead_time_unit: Schema.Literals(['days', 'weeks']).annotate({
            description: 'The unit of time which lead_time is measured in',
          }),
          ship_date: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The date the item will be available to ship. In the response body of the request, `estimated_ship_date`, will be the same as ship_date. Date must be ISO8601 format - e.g: 2015-04-09T10:52:23-00:00.',
            }),
          ),
        }).annotate({
          description:
            'Create or update a preorder listing. Requires opt-in. Please contact sales@reverb.com if you would like to activate this feature.',
        }),
      ),
      price: Schema.optionalKey(
        Schema.Struct({
          amount: Schema.String.annotate({
            description: 'The amount of money being expressed, as a POSIX-compliant decimal number',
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
      prop_65_warning: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "If your listing contains chemicals that are required to be reported under California Prop 65, please provide your warning statement. We will add the required 'Warning' label and link to California's information page, so you only need to provide the body of the warning. For more information, see https://www.p65warnings.ca.gov/new-proposition-65-warnings",
        }),
      ),
      publish: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Publish your listing if draft' }),
      ),
      seller: Schema.optionalKey(
        Schema.Struct({ paypal_email: Schema.optionalKey(Schema.String) }),
      ),
      seller_cost: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Cost of goods in your currency as a POSIX-compliant decimal number (internal use only, not shown to buyers)',
        }),
      ),
      shipping: Schema.optionalKey(
        Schema.Struct({
          local: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'True if you offer local pickup' }),
          ),
          rates: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                rate: Schema.optionalKey(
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
                region_code: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Country code or subregion/superregion code. Full list of codes at /api/shipping/regions',
                  }),
                ),
              }),
            ).annotate({ description: 'List of shipping rates. Set to null to clear rates.' }),
          ),
        }),
      ),
      shipping_profile_id: Schema.optionalKey(
        Schema.String.annotate({ description: "id of a shop's shipping profile" }),
      ),
      shipping_profile_name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'DEPRECATED, please use shipping_profile_id. Name of a shipping profile',
        }),
      ),
      sku: Schema.optionalKey(
        Schema.String.annotate({ description: 'Unique identifier for product' }),
      ),
      sold_as_is: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'This item is sold As-Is and cannot be returned' }),
      ),
      storage_location: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Internal note used by sellers to back reference their catalog system when entering a listing',
        }),
      ),
      tax_exempt: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Listing is exempt from taxes / VAT' }),
      ),
      title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of your listing' })),
      upc: Schema.optionalKey(Schema.String.annotate({ description: 'Valid UPC code' })),
      upc_does_not_apply: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'True if a brand new product has no UPC code, ie for a handmade or custom item',
        }),
      ),
      videos: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({ link: Schema.String.annotate({ description: 'Valid YouTube url' }) }),
        ).annotate({ description: 'List of YouTube video urls. Note: ONLY ONE ALLOWED' }),
      ),
      year: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Supports many formats. Ex: 1979, mid-70s, late 90s',
        }),
      ),
    }),
  ),
})

export const deleteListingsSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
})

export const getListingsSlugEditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
})

export const postListingsSlugFlagHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'User input description specifying what is flag-worthy about this listing',
        }),
      ),
      reason: Schema.String.annotate({
        description:
          "Valid reasons: 'Sexuality/nudity', 'Hateful or inappropriate speech', 'Item not as described or potential fraud', 'Trademark infringement', 'Other'",
      }),
    }),
  ),
})

export const getListingsSlugReviewsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
})

export const postListingsSlugReviewsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
})

export const getListingsSlugSimilarListingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
})

export const getMyAccountHandler = defineHandler({})

export const putMyAccountHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
        Schema.String.annotate({ description: 'The shipping region preference for the account' }),
      ),
      third_party_ad_data_consent: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'The privacy setting preference for the account' }),
      ),
    }),
  ),
})

export const getMyAddressesHandler = defineHandler({})

export const postMyAddressesHandler = defineHandler({})

export const putMyAddressesAddressIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ address_id: Schema.String })),
})

export const deleteMyAddressesAddressIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ address_id: Schema.String })),
})

export const getMyConversationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
})

export const postMyConversationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
        Schema.String.annotate({ description: 'The uuid of the user you are trying to contact' }),
      ),
      shop_id: Schema.optionalKey(
        Schema.String.annotate({ description: 'The id of the shop you are trying to contact' }),
      ),
    }),
  ),
})

export const postMyConversationsConversationIdMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Struct({ body: Schema.String })),
})

export const getMyConversationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const putMyConversationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      read: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Should the conversation be marked as read' }),
      ),
    }),
  ),
})

export const getMyCountsHandler = defineHandler({})

export const postMyCuratedSetProductProductIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ product_id: Schema.String })),
})

export const deleteMyCuratedSetProductProductIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ product_id: Schema.String })),
})

export const getMyFeedHandler = defineHandler({})

export const getMyFeedCustomizeHandler = defineHandler({})

export const getMyFeedGridHandler = defineHandler({})

export const getMyFeedbackReceivedHandler = defineHandler({})

export const getMyFeedbackSentHandler = defineHandler({})

export const getMyFollowsHandler = defineHandler({})

export const getMyFollowsArticlesHandler = defineHandler({})

export const postMyFollowsArticlesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({ category_uuids: Schema.String })),
})

export const getMyFollowsBrandsSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
})

export const postMyFollowsBrandsSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
})

export const deleteMyFollowsBrandsSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
})

export const getMyFollowsCategoriesCategorySubcategoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ category: Schema.String, subcategory: Schema.String }),
  ),
})

export const postMyFollowsCategoriesCategorySubcategoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ category: Schema.String, subcategory: Schema.String }),
  ),
})

export const deleteMyFollowsCategoriesCategorySubcategoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ category: Schema.String, subcategory: Schema.String }),
  ),
})

export const getMyFollowsCategoriesIdentifierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ identifier: Schema.String })),
})

export const postMyFollowsCategoriesIdentifierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ identifier: Schema.String })),
})

export const deleteMyFollowsCategoriesIdentifierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ identifier: Schema.String })),
})

export const postMyFollowsCategoriesUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String })),
})

export const getMyFollowsCollectionsSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
})

export const postMyFollowsCollectionsSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
})

export const deleteMyFollowsCollectionsSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
})

export const getMyFollowsHandpickedSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
})

export const postMyFollowsHandpickedSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
})

export const deleteMyFollowsHandpickedSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
})

export const getMyFollowsSearchHandler = defineHandler({})

export const postMyFollowsSearchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
        Schema.String.annotate({ description: 'Visual finish of the item, common for guitars' }),
      ),
      handmade: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Handmade items only' })),
      item_city: Schema.optionalKey(
        Schema.String.annotate({ description: 'City where item is located' }),
      ),
      item_country: Schema.optionalKey(
        Schema.String.annotate({ description: 'DEPRECATED - Country code where item is located' }),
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
          description: 'Make(s)/brand of item (e.g. Fender). Can take a single value or an array.',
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
      shop: Schema.optionalKey(Schema.String.annotate({ description: 'Slug of shop to search' })),
      shop_id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of shop to search' })),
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
})

export const getMyFollowsShopsSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
})

export const postMyFollowsShopsSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
})

export const deleteMyFollowsShopsSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
})

export const deleteMyFollowsFollowIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ follow_id: Schema.String })),
})

export const postMyFollowsFollowIdAlertHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ follow_id: Schema.String })),
})

export const deleteMyFollowsFollowIdAlertHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ follow_id: Schema.String })),
})

export const getMyListingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      category: Schema.optionalKey(Schema.String),
      product_type: Schema.optionalKey(Schema.String),
      conditions: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
})

export const getMyListingsDraftsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      category: Schema.optionalKey(Schema.String),
      product_type: Schema.optionalKey(Schema.String),
      conditions: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
})

export const getMyListingsNegotiationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
})

export const putMyListingsSlugStateEndHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      reason: Schema.Literals(['not_sold', 'reverb_sale']).annotate({
        description:
          'The reason this listing is being ended. Valid reasons: ["not_sold", "reverb_sale"].',
      }),
    }),
  ),
})

export const getMyListsHandler = defineHandler({})

export const getMyNegotiationsBuyingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
})

export const getMyNegotiationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postMyNegotiationsIdAcceptHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.optionalKey(
        Schema.String.annotate({ description: 'Message to include with accepted offer' }),
      ),
    }),
  ),
})

export const postMyNegotiationsIdCounterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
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
            description: 'The amount of money being expressed, as a POSIX-compliant decimal number',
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
            description: 'The amount of money being expressed, as a POSIX-compliant decimal number',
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
})

export const postMyNegotiationsIdDeclineHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getMyOrdersAwaitingFeedbackHandler = defineHandler({})

export const getMyOrdersBuyingAllHandler = defineHandler({})

export const getMyOrdersBuyingByUuidUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String })),
})

export const getMyOrdersBuyingUnpaidHandler = defineHandler({})

export const getMyOrdersBuyingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postMyOrdersBuyingIdMarkReceivedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getMyOrdersSellingAllHandler = defineHandler({})

export const getMyOrdersSellingAwaitingShipmentHandler = defineHandler({})

export const getMyOrdersSellingBuyerHistoryBuyerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ buyer_id: Schema.String })),
})

export const getMyOrdersSellingByUuidUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String })),
})

export const getMyOrdersSellingUnpaidHandler = defineHandler({})

export const getMyOrdersSellingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postMyOrdersSellingIdMarkPickedUpHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      date: Schema.optionalKey(
        Schema.String.annotate({ description: 'Date the item was picked up.' }),
      ),
    }),
  ),
})

export const postMyOrdersSellingIdShipHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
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
})

export const postMyOrdersSellingOrderIdRefundRequestsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ order_id: Schema.String })),
})

export const getMyPaymentsSellingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
})

export const getMyPaymentsSellingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getMyPayoutsHandler = defineHandler({})

export const getMyPayoutsIdLineItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getMyRefundRequestsSellingHandler = defineHandler({})

export const putMyRefundRequestsSellingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getMyViewedListingsHandler = defineHandler({})

export const getMyWishlistHandler = defineHandler({})

export const putMyWishlistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const deleteMyWishlistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getOrdersOrderIdFeedbackBuyerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ order_id: Schema.String })),
})

export const postOrdersOrderIdFeedbackBuyerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ order_id: Schema.String })),
})

export const getOrdersOrderIdFeedbackSellerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ order_id: Schema.String })),
})

export const postOrdersOrderIdFeedbackSellerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ order_id: Schema.String })),
})

export const getPaymentMethodsHandler = defineHandler({})

export const getPriceguideIdTransactionsSummaryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      number_of_months: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(3))),
      condition: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('used'))),
    }),
  ),
})

export const getProductsReviewsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const putProductsReviewsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      body: Schema.optionalKey(Schema.String.annotate({ description: 'Content of the review' })),
      rating: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Rating from 1 to 5' }),
      ),
      title: Schema.optionalKey(Schema.String.annotate({ description: 'Title for the review' })),
    }),
  ),
})

export const getProductsSlugReviewsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
})

export const postProductsSlugReviewsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
})

export const getSalesReverbHandler = defineHandler({})

export const getSalesSellerHandler = defineHandler({})

export const postSalesSaleIdListingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sale_id: Schema.String })),
})

export const deleteSalesSaleIdListingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sale_id: Schema.String })),
})

export const getSalesSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
})

export const getShippingProvidersHandler = defineHandler({})

export const getShippingRegionsHandler = defineHandler({})

export const getShopHandler = defineHandler({})

export const putShopHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      address: Schema.optionalKey(
        Schema.Struct({
          country_code: Schema.optionalKey(Schema.String),
          extended_address: Schema.optionalKey(Schema.String),
          locality: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          phone: Schema.optionalKey(Schema.String),
          postal_code: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
          street_address: Schema.optionalKey(Schema.String),
        }),
      ),
      currency: Schema.optionalKey(
        Schema.Literals(['USD', 'CAD', 'EUR', 'GBP', 'AUD', 'JPY', 'NZD', 'MXN']),
      ),
      description: Schema.optionalKey(Schema.String),
      legal_country_code: Schema.optionalKey(
        Schema.Literals([
          'AD',
          'AE',
          'AF',
          'AG',
          'AI',
          'AL',
          'AM',
          'AO',
          'AR',
          'AS',
          'AT',
          'AU',
          'AW',
          'AX',
          'AZ',
          'BA',
          'BB',
          'BD',
          'BE',
          'BF',
          'BG',
          'BH',
          'BI',
          'BJ',
          'BL',
          'BM',
          'BN',
          'BO',
          'BQ',
          'BR',
          'BS',
          'BT',
          'BV',
          'BW',
          'BY',
          'BZ',
          'CA',
          'CC',
          'CD',
          'CF',
          'CG',
          'CH',
          'CI',
          'CK',
          'CL',
          'CM',
          'CN',
          'CO',
          'CR',
          'CV',
          'CW',
          'CX',
          'CY',
          'CZ',
          'DE',
          'DJ',
          'DK',
          'DM',
          'DO',
          'DZ',
          'EC',
          'EE',
          'EG',
          'EH',
          'ER',
          'ES',
          'ET',
          'FI',
          'FJ',
          'FK',
          'FM',
          'FO',
          'FR',
          'GA',
          'GB',
          'GD',
          'GE',
          'GF',
          'GG',
          'GH',
          'GI',
          'GL',
          'GM',
          'GN',
          'GP',
          'GQ',
          'GR',
          'GS',
          'GT',
          'GU',
          'GW',
          'GY',
          'HK',
          'HM',
          'HN',
          'HR',
          'HT',
          'HU',
          'ID',
          'IE',
          'IL',
          'IM',
          'IN',
          'IO',
          'IQ',
          'IS',
          'IT',
          'JE',
          'JM',
          'JO',
          'JP',
          'KE',
          'KG',
          'KH',
          'KI',
          'KM',
          'KN',
          'KR',
          'KW',
          'KY',
          'KZ',
          'LA',
          'LB',
          'LC',
          'LI',
          'LK',
          'LR',
          'LS',
          'LT',
          'LU',
          'LV',
          'LY',
          'MA',
          'MC',
          'MD',
          'ME',
          'MF',
          'MG',
          'MH',
          'MK',
          'ML',
          'MM',
          'MN',
          'MO',
          'MP',
          'MQ',
          'MR',
          'MS',
          'MT',
          'MU',
          'MV',
          'MW',
          'MX',
          'MY',
          'MZ',
          'NA',
          'NC',
          'NE',
          'NF',
          'NG',
          'NI',
          'NL',
          'NO',
          'NP',
          'NR',
          'NU',
          'NZ',
          'OM',
          'PA',
          'PE',
          'PF',
          'PG',
          'PH',
          'PK',
          'PL',
          'PM',
          'PN',
          'PS',
          'PT',
          'PW',
          'PY',
          'QA',
          'RE',
          'RO',
          'RS',
          'RU',
          'RW',
          'SA',
          'SB',
          'SC',
          'SE',
          'SG',
          'SH',
          'SI',
          'SJ',
          'SK',
          'SL',
          'SM',
          'SN',
          'SO',
          'SR',
          'SS',
          'ST',
          'SV',
          'SX',
          'SZ',
          'TC',
          'TD',
          'TF',
          'TG',
          'TH',
          'TJ',
          'TK',
          'TL',
          'TM',
          'TN',
          'TO',
          'TR',
          'TT',
          'TV',
          'TW',
          'TZ',
          'UA',
          'UG',
          'UM',
          'US',
          'UY',
          'UZ',
          'VA',
          'VC',
          'VE',
          'VG',
          'VI',
          'VN',
          'VU',
          'WF',
          'WS',
          'YE',
          'YT',
          'ZA',
          'ZM',
          'ZW',
        ]),
      ),
      legal_country_code_confirmed: Schema.optionalKey(Schema.Literal(true)),
      name: Schema.optionalKey(Schema.String),
      payment_policy: Schema.optionalKey(Schema.String),
      return_policy: Schema.optionalKey(Schema.String),
      shipping_policy: Schema.optionalKey(Schema.String),
      shop_type: Schema.optionalKey(Schema.Literals(['individual', 'business'])),
      website: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getShopListingConditionsHandler = defineHandler({})

export const getShopPaymentMethodsHandler = defineHandler({})

export const getShopVacationHandler = defineHandler({})

export const postShopVacationHandler = defineHandler({})

export const deleteShopVacationHandler = defineHandler({})

export const getShopsIdStorefrontsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getShopsShopIdShippingProfilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shop_id: Schema.String })),
})

export const getShopsSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_listing_count: Schema.optionalKey(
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
})

export const getShopsSlugFeedbackHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
})

export const getShopsSlugFeedbackBuyerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
})

export const getShopsSlugFeedbackSellerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
})

export const getWantsHandler = defineHandler({})

export const putWantsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const deleteWantsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getWebhooksRegistrationsHandler = defineHandler({})

export const postWebhooksRegistrationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      topic: Schema.Literals([
        'listings/update',
        'listings/publish',
        'listings/bumps-ran-out',
        'orders/create',
        'orders/update',
        'payments/create',
        'payments/update',
        'app/uninstalled',
      ]).annotate({
        description:
          'Valid values: listings/update, listings/publish, listings/bumps-ran-out, orders/create, orders/update, payments/create, payments/update, app/uninstalled',
      }),
      url: Schema.String,
    }),
  ),
})

export const getWebhooksRegistrationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const deleteWebhooksRegistrationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})
