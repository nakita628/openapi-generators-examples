import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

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
      schema: v.partial(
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
    },
  },
  description: 'the content of the request',
}
export const Body2RequestBody = {
  content: { 'application/json': { schema: v.object({ body: v.string() }) } },
  description: 'the content of the request',
}
export const Body3RequestBody = {
  content: {
    'application/json': {
      schema: v.object({
        message: v.optional(
          v.pipe(v.string(), v.description('Message to include with counter offer')),
        ),
        price: v.pipe(v.string(), v.description('Offer price')),
        shipping_price: v.optional(
          v.pipe(v.string(), v.description('Shipping price (sellers only)')),
        ),
      }),
    },
  },
  description: 'the content of the request',
}

export const getArticlesHandler = defineHandler({
  query: v.object({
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
    query: v.optional(v.string()),
    exclude_featured: v.optional(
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
})

export const getArticlesCategoriesHandler = defineHandler({})

export const getCategoriesHandler = defineHandler({})

export const getCategoriesFlatHandler = defineHandler({})

export const getCategoriesTaxonomyHandler = defineHandler({})

export const getCategoriesProductTypeCategoryHandler = defineHandler({
  param: v.object({ product_type: v.string(), category: v.string() }),
})

export const getCategoriesUuidHandler = defineHandler({ param: v.object({ uuid: v.string() }) })

export const getComparisonShoppingPagesHandler = defineHandler({})

export const getComparisonShoppingPagesFindHandler = defineHandler({
  query: v.partial(v.object({ id: v.string(), slug: v.string() })),
})

export const getComparisonShoppingPagesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const getComparisonShoppingPagesIdListingsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    condition: v.string(),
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
})

export const getComparisonShoppingPagesIdReviewsHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const postConversationsConversationIdOfferHandler = defineHandler({
  param: v.object({ conversation_id: v.string() }),
  json: v.partial(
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
          v.description('The amount of money being expressed, as a POSIX-compliant decimal number'),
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
})

export const postConversationsIdOfferHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.object({
    message: v.optional(v.pipe(v.string(), v.description('Message to include with counter offer'))),
    price: v.pipe(v.string(), v.description('Offer price')),
    shipping_price: v.optional(v.pipe(v.string(), v.description('Shipping price (sellers only)'))),
  }),
})

export const getCountriesHandler = defineHandler({})

export const getCspsHandler = defineHandler({})

export const getCspsCategoriesHandler = defineHandler({})

export const getCspsFindHandler = defineHandler({
  query: v.partial(v.object({ id: v.string(), slug: v.string() })),
})

export const getCspsIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getCuratedSetsSlugHandler = defineHandler({ param: v.object({ slug: v.string() }) })

export const getCurrenciesDisplayHandler = defineHandler({})

export const getCurrenciesListingHandler = defineHandler({})

export const getFeedbackFeedbackIdHandler = defineHandler({
  param: v.object({ feedback_id: v.string() }),
})

export const getHandpickedSlugHandler = defineHandler({
  param: v.object({ slug: v.string() }),
  query: v.object({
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
})

export const getListingConditionsHandler = defineHandler({})

export const getListingsHandler = defineHandler({
  query: v.object({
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
})

export const postListingsHandler = defineHandler({
  json: v.partial(
    v.object({
      categories: v.array(
        v.partial(
          v.object({
            uuid: v.pipe(v.string(), v.description('UUID of the category for this listing.')),
          }),
        ),
      ),
      condition: v.pipe(
        v.object({
          uuid: v.pipe(
            v.picklist([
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
            ]),
            v.description('Condition UUID'),
          ),
        }),
        v.description('Condition'),
      ),
      description: v.pipe(
        v.string(),
        v.description('Product description. Please keep formatting to a minimum.'),
      ),
      exclusive_channel: v.pipe(
        v.picklist(['seller_site', 'reverb', 'none']),
        v.description(
          "Currently for users of seller sites only, this allows you to have a listing available only to your seller site by setting this to 'seller_site'",
        ),
      ),
      finish: v.pipe(v.string(), v.description("Finish, e.g. 'Sunburst'")),
      has_inventory: v.pipe(v.boolean(), v.description('Set true if selling more than one')),
      inventory: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Number of items available for sale. Reverb will increment and decrement automatically.',
        ),
      ),
      location: v.partial(
        v.object({
          country_code: v.pipe(v.string(), v.description('Ex: US')),
          locality: v.pipe(v.string(), v.description('Ex: Chicago')),
          region: v.pipe(v.string(), v.description('Ex: IL')),
        }),
      ),
      make: v.pipe(v.string(), v.description('ex: Fender, Gibson')),
      model: v.pipe(v.string(), v.description('ex: Stratocaster, SG')),
      multi_item: v.pipe(
        v.boolean(),
        v.description('Specifies if the listing is a bundle of multiple individual items'),
      ),
      offers_enabled: v.pipe(
        v.boolean(),
        v.description('Whether the listing accepts negotiated offers (default: true)'),
      ),
      origin_country_code: v.pipe(
        v.string(),
        v.description('Country of origin/manufacture, ISO code (e.g: US)'),
      ),
      photos: v.pipe(
        v.array(v.string()),
        v.description("An array of image URLs. Ex: ['http://my.site.com/image.jpg']"),
      ),
      preorder_info: v.pipe(
        v.object({
          lead_time: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The amount of time before the item will be ready to ship. When lead_time is submitted it is converted into days and added to the current date to produce `estimated_ship_date` in the response body of the request.',
              ),
            ),
          ),
          lead_time_unit: v.pipe(
            v.picklist(['days', 'weeks']),
            v.description('The unit of time which lead_time is measured in'),
          ),
          ship_date: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The date the item will be available to ship. In the response body of the request, `estimated_ship_date`, will be the same as ship_date. Date must be ISO8601 format - e.g: 2015-04-09T10:52:23-00:00.',
              ),
            ),
          ),
        }),
        v.description(
          'Create or update a preorder listing. Requires opt-in. Please contact sales@reverb.com if you would like to activate this feature.',
        ),
      ),
      price: v.object({
        amount: v.pipe(
          v.string(),
          v.description('The amount of money being expressed, as a POSIX-compliant decimal number'),
        ),
        currency: v.pipe(
          v.picklist(['USD', 'CAD', 'EUR', 'GBP', 'AUD', 'JPY', 'NZD', 'MXN']),
          v.description('The currency the money will be expressed in'),
        ),
      }),
      prop_65_warning: v.pipe(
        v.string(),
        v.description(
          "If your listing contains chemicals that are required to be reported under California Prop 65, please provide your warning statement. We will add the required 'Warning' label and link to California's information page, so you only need to provide the body of the warning. For more information, see https://www.p65warnings.ca.gov/new-proposition-65-warnings",
        ),
      ),
      publish: v.pipe(v.boolean(), v.description('Publish your listing if draft')),
      seller: v.partial(v.object({ paypal_email: v.string() })),
      seller_cost: v.pipe(
        v.string(),
        v.description(
          'Cost of goods in your currency as a POSIX-compliant decimal number (internal use only, not shown to buyers)',
        ),
      ),
      shipping: v.partial(
        v.object({
          local: v.pipe(v.boolean(), v.description('True if you offer local pickup')),
          rates: v.pipe(
            v.array(
              v.partial(
                v.object({
                  rate: v.object({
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
                  region_code: v.pipe(
                    v.string(),
                    v.description(
                      'Country code or subregion/superregion code. Full list of codes at /api/shipping/regions',
                    ),
                  ),
                }),
              ),
            ),
            v.description('List of shipping rates. Set to null to clear rates.'),
          ),
        }),
      ),
      shipping_profile_id: v.pipe(v.string(), v.description("id of a shop's shipping profile")),
      shipping_profile_name: v.pipe(
        v.string(),
        v.description('DEPRECATED, please use shipping_profile_id. Name of a shipping profile'),
      ),
      sku: v.pipe(v.string(), v.description('Unique identifier for product')),
      sold_as_is: v.pipe(
        v.boolean(),
        v.description('This item is sold As-Is and cannot be returned'),
      ),
      storage_location: v.pipe(
        v.string(),
        v.description(
          'Internal note used by sellers to back reference their catalog system when entering a listing',
        ),
      ),
      tax_exempt: v.pipe(v.boolean(), v.description('Listing is exempt from taxes / VAT')),
      title: v.pipe(v.string(), v.description('Title of your listing')),
      upc: v.pipe(v.string(), v.description('Valid UPC code')),
      upc_does_not_apply: v.pipe(
        v.boolean(),
        v.description(
          'True if a brand new product has no UPC code, ie for a handmade or custom item',
        ),
      ),
      videos: v.pipe(
        v.array(v.object({ link: v.pipe(v.string(), v.description('Valid YouTube url')) })),
        v.description('List of YouTube video urls. Note: ONLY ONE ALLOWED'),
      ),
      year: v.pipe(v.string(), v.description('Supports many formats. Ex: 1979, mid-70s, late 90s')),
    }),
  ),
})

export const getListingsAllHandler = defineHandler({
  query: v.object({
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
})

export const getListingsFacetsSellerLocationHandler = defineHandler({})

export const getListingsIdNegotiationHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const postListingsIdOfferHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.object({
    message: v.optional(v.pipe(v.string(), v.description('Message to include with counter offer'))),
    price: v.pipe(v.string(), v.description('Offer price')),
    shipping_price: v.optional(v.pipe(v.string(), v.description('Shipping price (sellers only)'))),
  }),
})

export const getListingsListingIdBumpHandler = defineHandler({
  param: v.object({ listing_id: v.string() }),
})

export const postListingsListingIdBumpBudgetTypeHandler = defineHandler({
  param: v.object({ listing_id: v.string(), budget_type: v.string() }),
})

export const postListingsListingIdConversationsHandler = defineHandler({
  param: v.object({ listing_id: v.string() }),
  json: v.object({ body: v.string() }),
})

export const getListingsListingIdImagesHandler = defineHandler({
  param: v.object({ listing_id: v.string() }),
})

export const deleteListingsListingIdImagesImageIdHandler = defineHandler({
  param: v.object({ listing_id: v.string(), image_id: v.string() }),
})

export const getListingsListingIdSalesHandler = defineHandler({
  param: v.object({ listing_id: v.string() }),
})

export const getListingsSlugHandler = defineHandler({ param: v.object({ slug: v.string() }) })

export const putListingsSlugHandler = defineHandler({
  param: v.object({ slug: v.string() }),
  json: v.partial(
    v.object({
      categories: v.array(
        v.partial(
          v.object({
            uuid: v.pipe(v.string(), v.description('UUID of the category for this listing.')),
          }),
        ),
      ),
      condition: v.pipe(
        v.object({
          uuid: v.pipe(
            v.picklist([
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
            ]),
            v.description('Condition UUID'),
          ),
        }),
        v.description('Condition'),
      ),
      description: v.pipe(
        v.string(),
        v.description('Product description. Please keep formatting to a minimum.'),
      ),
      exclusive_channel: v.pipe(
        v.picklist(['seller_site', 'reverb', 'none']),
        v.description(
          "Currently for users of seller sites only, this allows you to have a listing available only to your seller site by setting this to 'seller_site'",
        ),
      ),
      finish: v.pipe(v.string(), v.description("Finish, e.g. 'Sunburst'")),
      has_inventory: v.pipe(v.boolean(), v.description('Set true if selling more than one')),
      inventory: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Number of items available for sale. Reverb will increment and decrement automatically.',
        ),
      ),
      location: v.partial(
        v.object({
          country_code: v.pipe(v.string(), v.description('Ex: US')),
          locality: v.pipe(v.string(), v.description('Ex: Chicago')),
          region: v.pipe(v.string(), v.description('Ex: IL')),
        }),
      ),
      make: v.pipe(v.string(), v.description('ex: Fender, Gibson')),
      model: v.pipe(v.string(), v.description('ex: Stratocaster, SG')),
      multi_item: v.pipe(
        v.boolean(),
        v.description('Specifies if the listing is a bundle of multiple individual items'),
      ),
      offers_enabled: v.pipe(
        v.boolean(),
        v.description('Whether the listing accepts negotiated offers (default: true)'),
      ),
      origin_country_code: v.pipe(
        v.string(),
        v.description('Country of origin/manufacture, ISO code (e.g: US)'),
      ),
      photos: v.pipe(
        v.array(v.string()),
        v.description("An array of image URLs. Ex: ['http://my.site.com/image.jpg']"),
      ),
      preorder_info: v.pipe(
        v.object({
          lead_time: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The amount of time before the item will be ready to ship. When lead_time is submitted it is converted into days and added to the current date to produce `estimated_ship_date` in the response body of the request.',
              ),
            ),
          ),
          lead_time_unit: v.pipe(
            v.picklist(['days', 'weeks']),
            v.description('The unit of time which lead_time is measured in'),
          ),
          ship_date: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The date the item will be available to ship. In the response body of the request, `estimated_ship_date`, will be the same as ship_date. Date must be ISO8601 format - e.g: 2015-04-09T10:52:23-00:00.',
              ),
            ),
          ),
        }),
        v.description(
          'Create or update a preorder listing. Requires opt-in. Please contact sales@reverb.com if you would like to activate this feature.',
        ),
      ),
      price: v.object({
        amount: v.pipe(
          v.string(),
          v.description('The amount of money being expressed, as a POSIX-compliant decimal number'),
        ),
        currency: v.pipe(
          v.picklist(['USD', 'CAD', 'EUR', 'GBP', 'AUD', 'JPY', 'NZD', 'MXN']),
          v.description('The currency the money will be expressed in'),
        ),
      }),
      prop_65_warning: v.pipe(
        v.string(),
        v.description(
          "If your listing contains chemicals that are required to be reported under California Prop 65, please provide your warning statement. We will add the required 'Warning' label and link to California's information page, so you only need to provide the body of the warning. For more information, see https://www.p65warnings.ca.gov/new-proposition-65-warnings",
        ),
      ),
      publish: v.pipe(v.boolean(), v.description('Publish your listing if draft')),
      seller: v.partial(v.object({ paypal_email: v.string() })),
      seller_cost: v.pipe(
        v.string(),
        v.description(
          'Cost of goods in your currency as a POSIX-compliant decimal number (internal use only, not shown to buyers)',
        ),
      ),
      shipping: v.partial(
        v.object({
          local: v.pipe(v.boolean(), v.description('True if you offer local pickup')),
          rates: v.pipe(
            v.array(
              v.partial(
                v.object({
                  rate: v.object({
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
                  region_code: v.pipe(
                    v.string(),
                    v.description(
                      'Country code or subregion/superregion code. Full list of codes at /api/shipping/regions',
                    ),
                  ),
                }),
              ),
            ),
            v.description('List of shipping rates. Set to null to clear rates.'),
          ),
        }),
      ),
      shipping_profile_id: v.pipe(v.string(), v.description("id of a shop's shipping profile")),
      shipping_profile_name: v.pipe(
        v.string(),
        v.description('DEPRECATED, please use shipping_profile_id. Name of a shipping profile'),
      ),
      sku: v.pipe(v.string(), v.description('Unique identifier for product')),
      sold_as_is: v.pipe(
        v.boolean(),
        v.description('This item is sold As-Is and cannot be returned'),
      ),
      storage_location: v.pipe(
        v.string(),
        v.description(
          'Internal note used by sellers to back reference their catalog system when entering a listing',
        ),
      ),
      tax_exempt: v.pipe(v.boolean(), v.description('Listing is exempt from taxes / VAT')),
      title: v.pipe(v.string(), v.description('Title of your listing')),
      upc: v.pipe(v.string(), v.description('Valid UPC code')),
      upc_does_not_apply: v.pipe(
        v.boolean(),
        v.description(
          'True if a brand new product has no UPC code, ie for a handmade or custom item',
        ),
      ),
      videos: v.pipe(
        v.array(v.object({ link: v.pipe(v.string(), v.description('Valid YouTube url')) })),
        v.description('List of YouTube video urls. Note: ONLY ONE ALLOWED'),
      ),
      year: v.pipe(v.string(), v.description('Supports many formats. Ex: 1979, mid-70s, late 90s')),
    }),
  ),
})

export const deleteListingsSlugHandler = defineHandler({ param: v.object({ slug: v.string() }) })

export const getListingsSlugEditHandler = defineHandler({ param: v.object({ slug: v.string() }) })

export const postListingsSlugFlagHandler = defineHandler({
  param: v.object({ slug: v.string() }),
  json: v.object({
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('User input description specifying what is flag-worthy about this listing'),
      ),
    ),
    reason: v.pipe(
      v.string(),
      v.description(
        "Valid reasons: 'Sexuality/nudity', 'Hateful or inappropriate speech', 'Item not as described or potential fraud', 'Trademark infringement', 'Other'",
      ),
    ),
  }),
})

export const getListingsSlugReviewsHandler = defineHandler({
  param: v.object({ slug: v.string() }),
})

export const postListingsSlugReviewsHandler = defineHandler({
  param: v.object({ slug: v.string() }),
})

export const getListingsSlugSimilarListingsHandler = defineHandler({
  param: v.object({ slug: v.string() }),
})

export const getMyAccountHandler = defineHandler({})

export const putMyAccountHandler = defineHandler({
  json: v.partial(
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
})

export const getMyAddressesHandler = defineHandler({})

export const postMyAddressesHandler = defineHandler({})

export const putMyAddressesAddressIdHandler = defineHandler({
  param: v.object({ address_id: v.string() }),
})

export const deleteMyAddressesAddressIdHandler = defineHandler({
  param: v.object({ address_id: v.string() }),
})

export const getMyConversationsHandler = defineHandler({
  query: v.object({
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
})

export const postMyConversationsHandler = defineHandler({
  json: v.object({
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
})

export const postMyConversationsConversationIdMessagesHandler = defineHandler({
  param: v.object({ conversation_id: v.string() }),
  json: v.object({ body: v.string() }),
})

export const getMyConversationsIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const putMyConversationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.partial(
    v.object({
      read: v.pipe(v.boolean(), v.description('Should the conversation be marked as read')),
    }),
  ),
})

export const getMyCountsHandler = defineHandler({})

export const postMyCuratedSetProductProductIdHandler = defineHandler({
  param: v.object({ product_id: v.string() }),
})

export const deleteMyCuratedSetProductProductIdHandler = defineHandler({
  param: v.object({ product_id: v.string() }),
})

export const getMyFeedHandler = defineHandler({})

export const getMyFeedCustomizeHandler = defineHandler({})

export const getMyFeedGridHandler = defineHandler({})

export const getMyFeedbackReceivedHandler = defineHandler({})

export const getMyFeedbackSentHandler = defineHandler({})

export const getMyFollowsHandler = defineHandler({})

export const getMyFollowsArticlesHandler = defineHandler({})

export const postMyFollowsArticlesHandler = defineHandler({
  json: v.object({ category_uuids: v.string() }),
})

export const getMyFollowsBrandsSlugHandler = defineHandler({
  param: v.object({ slug: v.string() }),
})

export const postMyFollowsBrandsSlugHandler = defineHandler({
  param: v.object({ slug: v.string() }),
})

export const deleteMyFollowsBrandsSlugHandler = defineHandler({
  param: v.object({ slug: v.string() }),
})

export const getMyFollowsCategoriesCategorySubcategoryHandler = defineHandler({
  param: v.object({ category: v.string(), subcategory: v.string() }),
})

export const postMyFollowsCategoriesCategorySubcategoryHandler = defineHandler({
  param: v.object({ category: v.string(), subcategory: v.string() }),
})

export const deleteMyFollowsCategoriesCategorySubcategoryHandler = defineHandler({
  param: v.object({ category: v.string(), subcategory: v.string() }),
})

export const getMyFollowsCategoriesIdentifierHandler = defineHandler({
  param: v.object({ identifier: v.string() }),
})

export const postMyFollowsCategoriesIdentifierHandler = defineHandler({
  param: v.object({ identifier: v.string() }),
})

export const deleteMyFollowsCategoriesIdentifierHandler = defineHandler({
  param: v.object({ identifier: v.string() }),
})

export const postMyFollowsCategoriesUuidHandler = defineHandler({
  param: v.object({ uuid: v.string() }),
})

export const getMyFollowsCollectionsSlugHandler = defineHandler({
  param: v.object({ slug: v.string() }),
})

export const postMyFollowsCollectionsSlugHandler = defineHandler({
  param: v.object({ slug: v.string() }),
})

export const deleteMyFollowsCollectionsSlugHandler = defineHandler({
  param: v.object({ slug: v.string() }),
})

export const getMyFollowsHandpickedSlugHandler = defineHandler({
  param: v.object({ slug: v.string() }),
})

export const postMyFollowsHandpickedSlugHandler = defineHandler({
  param: v.object({ slug: v.string() }),
})

export const deleteMyFollowsHandpickedSlugHandler = defineHandler({
  param: v.object({ slug: v.string() }),
})

export const getMyFollowsSearchHandler = defineHandler({})

export const postMyFollowsSearchHandler = defineHandler({
  json: v.partial(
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
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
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
      finish: v.pipe(v.string(), v.description('Visual finish of the item, common for guitars')),
      handmade: v.pipe(v.boolean(), v.description('Handmade items only')),
      item_city: v.pipe(v.string(), v.description('City where item is located')),
      item_country: v.pipe(
        v.string(),
        v.description('DEPRECATED - Country code where item is located'),
      ),
      item_region: v.pipe(v.string(), v.description('Country code where item is located')),
      item_state: v.pipe(v.string(), v.description('State or region code where item is located')),
      listing_type: v.pipe(
        v.picklist(['auctions', 'offers']),
        v.description('Type of listing: auctions,offers'),
      ),
      local_pickup: v.pipe(v.boolean(), v.description('Only items that offer local pickup')),
      make: v.pipe(
        v.array(v.string()),
        v.description('Make(s)/brand of item (e.g. Fender). Can take a single value or an array.'),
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
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Maximum price of search results (USD)'),
      ),
      price_min: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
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
})

export const getMyFollowsShopsSlugHandler = defineHandler({ param: v.object({ slug: v.string() }) })

export const postMyFollowsShopsSlugHandler = defineHandler({
  param: v.object({ slug: v.string() }),
})

export const deleteMyFollowsShopsSlugHandler = defineHandler({
  param: v.object({ slug: v.string() }),
})

export const deleteMyFollowsFollowIdHandler = defineHandler({
  param: v.object({ follow_id: v.string() }),
})

export const postMyFollowsFollowIdAlertHandler = defineHandler({
  param: v.object({ follow_id: v.string() }),
})

export const deleteMyFollowsFollowIdAlertHandler = defineHandler({
  param: v.object({ follow_id: v.string() }),
})

export const getMyListingsHandler = defineHandler({
  query: v.object({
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
})

export const getMyListingsDraftsHandler = defineHandler({
  query: v.partial(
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
})

export const getMyListingsNegotiationsHandler = defineHandler({
  query: v.object({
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
})

export const putMyListingsSlugStateEndHandler = defineHandler({
  param: v.object({ slug: v.string() }),
  json: v.object({
    reason: v.pipe(
      v.picklist(['not_sold', 'reverb_sale']),
      v.description(
        'The reason this listing is being ended. Valid reasons: ["not_sold", "reverb_sale"].',
      ),
    ),
  }),
})

export const getMyListsHandler = defineHandler({})

export const getMyNegotiationsBuyingHandler = defineHandler({
  query: v.object({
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
})

export const getMyNegotiationsIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const postMyNegotiationsIdAcceptHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.partial(
    v.object({
      message: v.pipe(v.string(), v.description('Message to include with accepted offer')),
    }),
  ),
})

export const postMyNegotiationsIdCounterHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.partial(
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
          v.description('The amount of money being expressed, as a POSIX-compliant decimal number'),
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
})

export const postMyNegotiationsIdDeclineHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const getMyOrdersAwaitingFeedbackHandler = defineHandler({})

export const getMyOrdersBuyingAllHandler = defineHandler({})

export const getMyOrdersBuyingByUuidUuidHandler = defineHandler({
  param: v.object({ uuid: v.string() }),
})

export const getMyOrdersBuyingUnpaidHandler = defineHandler({})

export const getMyOrdersBuyingIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const postMyOrdersBuyingIdMarkReceivedHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const getMyOrdersSellingAllHandler = defineHandler({})

export const getMyOrdersSellingAwaitingShipmentHandler = defineHandler({})

export const getMyOrdersSellingBuyerHistoryBuyerIdHandler = defineHandler({
  param: v.object({ buyer_id: v.string() }),
})

export const getMyOrdersSellingByUuidUuidHandler = defineHandler({
  param: v.object({ uuid: v.string() }),
})

export const getMyOrdersSellingUnpaidHandler = defineHandler({})

export const getMyOrdersSellingIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const postMyOrdersSellingIdMarkPickedUpHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.partial(
    v.object({ date: v.pipe(v.string(), v.description('Date the item was picked up.')) }),
  ),
})

export const postMyOrdersSellingIdShipHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.object({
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
})

export const postMyOrdersSellingOrderIdRefundRequestsHandler = defineHandler({
  param: v.object({ order_id: v.string() }),
})

export const getMyPaymentsSellingHandler = defineHandler({
  query: v.object({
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
})

export const getMyPaymentsSellingIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getMyPayoutsHandler = defineHandler({})

export const getMyPayoutsIdLineItemsHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getMyRefundRequestsSellingHandler = defineHandler({})

export const putMyRefundRequestsSellingIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const getMyViewedListingsHandler = defineHandler({})

export const getMyWishlistHandler = defineHandler({})

export const putMyWishlistIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const deleteMyWishlistIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getOrdersOrderIdFeedbackBuyerHandler = defineHandler({
  param: v.object({ order_id: v.string() }),
})

export const postOrdersOrderIdFeedbackBuyerHandler = defineHandler({
  param: v.object({ order_id: v.string() }),
})

export const getOrdersOrderIdFeedbackSellerHandler = defineHandler({
  param: v.object({ order_id: v.string() }),
})

export const postOrdersOrderIdFeedbackSellerHandler = defineHandler({
  param: v.object({ order_id: v.string() }),
})

export const getPaymentMethodsHandler = defineHandler({})

export const getPriceguideIdTransactionsSummaryHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    number_of_months: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '3',
      ),
      v.metadata({ default: 3 }),
    ),
    condition: v.optional(v.string(), 'used'),
  }),
})

export const getProductsReviewsIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const putProductsReviewsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.partial(
    v.object({
      body: v.pipe(v.string(), v.description('Content of the review')),
      rating: v.pipe(v.pipe(v.number(), v.integer()), v.description('Rating from 1 to 5')),
      title: v.pipe(v.string(), v.description('Title for the review')),
    }),
  ),
})

export const getProductsSlugReviewsHandler = defineHandler({
  param: v.object({ slug: v.string() }),
})

export const postProductsSlugReviewsHandler = defineHandler({
  param: v.object({ slug: v.string() }),
})

export const getSalesReverbHandler = defineHandler({})

export const getSalesSellerHandler = defineHandler({})

export const postSalesSaleIdListingsHandler = defineHandler({
  param: v.object({ sale_id: v.string() }),
})

export const deleteSalesSaleIdListingsHandler = defineHandler({
  param: v.object({ sale_id: v.string() }),
})

export const getSalesSlugHandler = defineHandler({ param: v.object({ slug: v.string() }) })

export const getShippingProvidersHandler = defineHandler({})

export const getShippingRegionsHandler = defineHandler({})

export const getShopHandler = defineHandler({})

export const putShopHandler = defineHandler({
  json: v.partial(
    v.object({
      address: v.partial(
        v.object({
          country_code: v.string(),
          extended_address: v.string(),
          locality: v.string(),
          name: v.string(),
          phone: v.string(),
          postal_code: v.string(),
          region: v.string(),
          street_address: v.string(),
        }),
      ),
      currency: v.picklist(['USD', 'CAD', 'EUR', 'GBP', 'AUD', 'JPY', 'NZD', 'MXN']),
      description: v.string(),
      legal_country_code: v.picklist([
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
      legal_country_code_confirmed: v.literal(true),
      name: v.string(),
      payment_policy: v.string(),
      return_policy: v.string(),
      shipping_policy: v.string(),
      shop_type: v.picklist(['individual', 'business']),
      website: v.string(),
    }),
  ),
})

export const getShopListingConditionsHandler = defineHandler({})

export const getShopPaymentMethodsHandler = defineHandler({})

export const getShopVacationHandler = defineHandler({})

export const postShopVacationHandler = defineHandler({})

export const deleteShopVacationHandler = defineHandler({})

export const getShopsIdStorefrontsHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getShopsShopIdShippingProfilesHandler = defineHandler({
  param: v.object({ shop_id: v.string() }),
})

export const getShopsSlugHandler = defineHandler({
  param: v.object({ slug: v.string() }),
  query: v.partial(
    v.object({
      include_listing_count: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const getShopsSlugFeedbackHandler = defineHandler({ param: v.object({ slug: v.string() }) })

export const getShopsSlugFeedbackBuyerHandler = defineHandler({
  param: v.object({ slug: v.string() }),
})

export const getShopsSlugFeedbackSellerHandler = defineHandler({
  param: v.object({ slug: v.string() }),
})

export const getWantsHandler = defineHandler({})

export const putWantsIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const deleteWantsIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getWebhooksRegistrationsHandler = defineHandler({})

export const postWebhooksRegistrationsHandler = defineHandler({
  json: v.object({
    topic: v.pipe(
      v.picklist([
        'listings/update',
        'listings/publish',
        'listings/bumps-ran-out',
        'orders/create',
        'orders/update',
        'payments/create',
        'payments/update',
        'app/uninstalled',
      ]),
      v.description(
        'Valid values: listings/update, listings/publish, listings/bumps-ran-out, orders/create, orders/update, payments/create, payments/update, app/uninstalled',
      ),
    ),
    url: v.string(),
  }),
})

export const getWebhooksRegistrationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const deleteWebhooksRegistrationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})
