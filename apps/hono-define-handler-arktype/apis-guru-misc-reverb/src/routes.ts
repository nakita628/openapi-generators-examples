import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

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
      schema: type({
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
    },
  },
  description: 'the content of the request',
}
export const Body2RequestBody = {
  content: { 'application/json': { schema: type({ body: 'string' }) } },
  description: 'the content of the request',
}
export const Body3RequestBody = {
  content: {
    'application/json': {
      schema: type({
        'message?': type('string').describe('Message to include with counter offer'),
        price: type('string').describe('Offer price'),
        'shipping_price?': type('string').describe('Shipping price (sellers only)'),
      }),
    },
  },
  description: 'the content of the request',
}

export const getArticlesHandler = defineHandler({
  query: {
    '~standard': type({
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
      'query?': 'string',
      'exclude_featured?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getArticlesCategoriesHandler = defineHandler({})

export const getCategoriesHandler = defineHandler({})

export const getCategoriesFlatHandler = defineHandler({})

export const getCategoriesTaxonomyHandler = defineHandler({})

export const getCategoriesProductTypeCategoryHandler = defineHandler({
  param: { '~standard': type({ product_type: 'string', category: 'string' })['~standard'] },
})

export const getCategoriesUuidHandler = defineHandler({
  param: { '~standard': type({ uuid: 'string' })['~standard'] },
})

export const getComparisonShoppingPagesHandler = defineHandler({})

export const getComparisonShoppingPagesFindHandler = defineHandler({
  query: { '~standard': type({ 'id?': 'string', 'slug?': 'string' })['~standard'] },
})

export const getComparisonShoppingPagesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getComparisonShoppingPagesIdListingsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      condition: 'string',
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
    })['~standard'],
  },
})

export const getComparisonShoppingPagesIdReviewsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postConversationsConversationIdOfferHandler = defineHandler({
  param: { '~standard': type({ conversation_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postConversationsIdOfferHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'message?': type('string').describe('Message to include with counter offer'),
      price: type('string').describe('Offer price'),
      'shipping_price?': type('string').describe('Shipping price (sellers only)'),
    })['~standard'],
  },
})

export const getCountriesHandler = defineHandler({})

export const getCspsHandler = defineHandler({})

export const getCspsCategoriesHandler = defineHandler({})

export const getCspsFindHandler = defineHandler({
  query: { '~standard': type({ 'id?': 'string', 'slug?': 'string' })['~standard'] },
})

export const getCspsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getCuratedSetsSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
})

export const getCurrenciesDisplayHandler = defineHandler({})

export const getCurrenciesListingHandler = defineHandler({})

export const getFeedbackFeedbackIdHandler = defineHandler({
  param: { '~standard': type({ feedback_id: 'string' })['~standard'] },
})

export const getHandpickedSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
  query: {
    '~standard': type({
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
      'accepts_gift_cards?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    })['~standard'],
  },
})

export const getListingConditionsHandler = defineHandler({})

export const getListingsHandler = defineHandler({
  query: {
    '~standard': type({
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
      'accepts_gift_cards?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    })['~standard'],
  },
})

export const postListingsHandler = defineHandler({
  json: {
    '~standard': type({
      'categories?': type(
        type({ 'uuid?': type('string').describe('UUID of the category for this listing.') }),
      ).array(),
      'condition?': type({
        uuid: type(
          "'fbf35668-96a0-4baa-bcde-ab18d6b1b329' | '6a9dfcad-600b-46c8-9e08-ce6e5057921e' | '98777886-76d0-44c8-865e-bb40e669e934' | 'f7a3f48c-972a-44c6-b01a-0cd27488d3f6' | 'ae4d9114-1bd7-4ec5-a4ba-6653af5ac84d' | 'df268ad1-c462-4ba6-b6db-e007e23922ea' | 'ac5b9c1e-dc78-466d-b0b3-7cf712967a48' | '6db7df88-293b-4017-a1c1-cdb5e599fa1a' | '9225283f-60c2-4413-ad18-1f5eba7a856f' | '7c3f45de-2ae0-4c81-8400-fdb6b1d74890'",
        ).describe('Condition UUID'),
      }).describe('Condition'),
      'description?': type('string').describe(
        'Product description. Please keep formatting to a minimum.',
      ),
      'exclusive_channel?': type("'seller_site' | 'reverb' | 'none'").describe(
        "Currently for users of seller sites only, this allows you to have a listing available only to your seller site by setting this to 'seller_site'",
      ),
      'finish?': type('string').describe("Finish, e.g. 'Sunburst'"),
      'has_inventory?': type('boolean').describe('Set true if selling more than one'),
      'inventory?': type('number.integer').describe(
        'Number of items available for sale. Reverb will increment and decrement automatically.',
      ),
      'location?': type({
        'country_code?': type('string').describe('Ex: US'),
        'locality?': type('string').describe('Ex: Chicago'),
        'region?': type('string').describe('Ex: IL'),
      }),
      'make?': type('string').describe('ex: Fender, Gibson'),
      'model?': type('string').describe('ex: Stratocaster, SG'),
      'multi_item?': type('boolean').describe(
        'Specifies if the listing is a bundle of multiple individual items',
      ),
      'offers_enabled?': type('boolean').describe(
        'Whether the listing accepts negotiated offers (default: true)',
      ),
      'origin_country_code?': type('string').describe(
        'Country of origin/manufacture, ISO code (e.g: US)',
      ),
      'photos?': type('string[]').describe(
        "An array of image URLs. Ex: ['http://my.site.com/image.jpg']",
      ),
      'preorder_info?': type({
        'lead_time?': type('number.integer').describe(
          'The amount of time before the item will be ready to ship. When lead_time is submitted it is converted into days and added to the current date to produce `estimated_ship_date` in the response body of the request.',
        ),
        lead_time_unit: type("'days' | 'weeks'").describe(
          'The unit of time which lead_time is measured in',
        ),
        'ship_date?': type('string').describe(
          'The date the item will be available to ship. In the response body of the request, `estimated_ship_date`, will be the same as ship_date. Date must be ISO8601 format - e.g: 2015-04-09T10:52:23-00:00.',
        ),
      }).describe(
        'Create or update a preorder listing. Requires opt-in. Please contact sales@reverb.com if you would like to activate this feature.',
      ),
      'price?': type({
        amount: type('string').describe(
          'The amount of money being expressed, as a POSIX-compliant decimal number',
        ),
        currency: type("'USD' | 'CAD' | 'EUR' | 'GBP' | 'AUD' | 'JPY' | 'NZD' | 'MXN'").describe(
          'The currency the money will be expressed in',
        ),
      }),
      'prop_65_warning?': type('string').describe(
        "If your listing contains chemicals that are required to be reported under California Prop 65, please provide your warning statement. We will add the required 'Warning' label and link to California's information page, so you only need to provide the body of the warning. For more information, see https://www.p65warnings.ca.gov/new-proposition-65-warnings",
      ),
      'publish?': type('boolean').describe('Publish your listing if draft'),
      'seller?': type({ 'paypal_email?': 'string' }),
      'seller_cost?': type('string').describe(
        'Cost of goods in your currency as a POSIX-compliant decimal number (internal use only, not shown to buyers)',
      ),
      'shipping?': type({
        'local?': type('boolean').describe('True if you offer local pickup'),
        'rates?': type(
          type({
            'rate?': type({
              amount: type('string').describe(
                'The amount of money being expressed, as a POSIX-compliant decimal number',
              ),
              currency: type(
                "'USD' | 'CAD' | 'EUR' | 'GBP' | 'AUD' | 'JPY' | 'NZD' | 'MXN'",
              ).describe('The currency the money will be expressed in'),
            }),
            'region_code?': type('string').describe(
              'Country code or subregion/superregion code. Full list of codes at /api/shipping/regions',
            ),
          }),
        )
          .array()
          .describe('List of shipping rates. Set to null to clear rates.'),
      }),
      'shipping_profile_id?': type('string').describe("id of a shop's shipping profile"),
      'shipping_profile_name?': type('string').describe(
        'DEPRECATED, please use shipping_profile_id. Name of a shipping profile',
      ),
      'sku?': type('string').describe('Unique identifier for product'),
      'sold_as_is?': type('boolean').describe('This item is sold As-Is and cannot be returned'),
      'storage_location?': type('string').describe(
        'Internal note used by sellers to back reference their catalog system when entering a listing',
      ),
      'tax_exempt?': type('boolean').describe('Listing is exempt from taxes / VAT'),
      'title?': type('string').describe('Title of your listing'),
      'upc?': type('string').describe('Valid UPC code'),
      'upc_does_not_apply?': type('boolean').describe(
        'True if a brand new product has no UPC code, ie for a handmade or custom item',
      ),
      'videos?': type(type({ link: type('string').describe('Valid YouTube url') }))
        .array()
        .describe('List of YouTube video urls. Note: ONLY ONE ALLOWED'),
      'year?': type('string').describe('Supports many formats. Ex: 1979, mid-70s, late 90s'),
    })['~standard'],
  },
})

export const getListingsAllHandler = defineHandler({
  query: {
    '~standard': type({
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
      'accepts_gift_cards?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    })['~standard'],
  },
})

export const getListingsFacetsSellerLocationHandler = defineHandler({})

export const getListingsIdNegotiationHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postListingsIdOfferHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'message?': type('string').describe('Message to include with counter offer'),
      price: type('string').describe('Offer price'),
      'shipping_price?': type('string').describe('Shipping price (sellers only)'),
    })['~standard'],
  },
})

export const getListingsListingIdBumpHandler = defineHandler({
  param: { '~standard': type({ listing_id: 'string' })['~standard'] },
})

export const postListingsListingIdBumpBudgetTypeHandler = defineHandler({
  param: { '~standard': type({ listing_id: 'string', budget_type: 'string' })['~standard'] },
})

export const postListingsListingIdConversationsHandler = defineHandler({
  param: { '~standard': type({ listing_id: 'string' })['~standard'] },
  json: { '~standard': type({ body: 'string' })['~standard'] },
})

export const getListingsListingIdImagesHandler = defineHandler({
  param: { '~standard': type({ listing_id: 'string' })['~standard'] },
})

export const deleteListingsListingIdImagesImageIdHandler = defineHandler({
  param: { '~standard': type({ listing_id: 'string', image_id: 'string' })['~standard'] },
})

export const getListingsListingIdSalesHandler = defineHandler({
  param: { '~standard': type({ listing_id: 'string' })['~standard'] },
})

export const getListingsSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
})

export const putListingsSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'categories?': type(
        type({ 'uuid?': type('string').describe('UUID of the category for this listing.') }),
      ).array(),
      'condition?': type({
        uuid: type(
          "'fbf35668-96a0-4baa-bcde-ab18d6b1b329' | '6a9dfcad-600b-46c8-9e08-ce6e5057921e' | '98777886-76d0-44c8-865e-bb40e669e934' | 'f7a3f48c-972a-44c6-b01a-0cd27488d3f6' | 'ae4d9114-1bd7-4ec5-a4ba-6653af5ac84d' | 'df268ad1-c462-4ba6-b6db-e007e23922ea' | 'ac5b9c1e-dc78-466d-b0b3-7cf712967a48' | '6db7df88-293b-4017-a1c1-cdb5e599fa1a' | '9225283f-60c2-4413-ad18-1f5eba7a856f' | '7c3f45de-2ae0-4c81-8400-fdb6b1d74890'",
        ).describe('Condition UUID'),
      }).describe('Condition'),
      'description?': type('string').describe(
        'Product description. Please keep formatting to a minimum.',
      ),
      'exclusive_channel?': type("'seller_site' | 'reverb' | 'none'").describe(
        "Currently for users of seller sites only, this allows you to have a listing available only to your seller site by setting this to 'seller_site'",
      ),
      'finish?': type('string').describe("Finish, e.g. 'Sunburst'"),
      'has_inventory?': type('boolean').describe('Set true if selling more than one'),
      'inventory?': type('number.integer').describe(
        'Number of items available for sale. Reverb will increment and decrement automatically.',
      ),
      'location?': type({
        'country_code?': type('string').describe('Ex: US'),
        'locality?': type('string').describe('Ex: Chicago'),
        'region?': type('string').describe('Ex: IL'),
      }),
      'make?': type('string').describe('ex: Fender, Gibson'),
      'model?': type('string').describe('ex: Stratocaster, SG'),
      'multi_item?': type('boolean').describe(
        'Specifies if the listing is a bundle of multiple individual items',
      ),
      'offers_enabled?': type('boolean').describe(
        'Whether the listing accepts negotiated offers (default: true)',
      ),
      'origin_country_code?': type('string').describe(
        'Country of origin/manufacture, ISO code (e.g: US)',
      ),
      'photos?': type('string[]').describe(
        "An array of image URLs. Ex: ['http://my.site.com/image.jpg']",
      ),
      'preorder_info?': type({
        'lead_time?': type('number.integer').describe(
          'The amount of time before the item will be ready to ship. When lead_time is submitted it is converted into days and added to the current date to produce `estimated_ship_date` in the response body of the request.',
        ),
        lead_time_unit: type("'days' | 'weeks'").describe(
          'The unit of time which lead_time is measured in',
        ),
        'ship_date?': type('string').describe(
          'The date the item will be available to ship. In the response body of the request, `estimated_ship_date`, will be the same as ship_date. Date must be ISO8601 format - e.g: 2015-04-09T10:52:23-00:00.',
        ),
      }).describe(
        'Create or update a preorder listing. Requires opt-in. Please contact sales@reverb.com if you would like to activate this feature.',
      ),
      'price?': type({
        amount: type('string').describe(
          'The amount of money being expressed, as a POSIX-compliant decimal number',
        ),
        currency: type("'USD' | 'CAD' | 'EUR' | 'GBP' | 'AUD' | 'JPY' | 'NZD' | 'MXN'").describe(
          'The currency the money will be expressed in',
        ),
      }),
      'prop_65_warning?': type('string').describe(
        "If your listing contains chemicals that are required to be reported under California Prop 65, please provide your warning statement. We will add the required 'Warning' label and link to California's information page, so you only need to provide the body of the warning. For more information, see https://www.p65warnings.ca.gov/new-proposition-65-warnings",
      ),
      'publish?': type('boolean').describe('Publish your listing if draft'),
      'seller?': type({ 'paypal_email?': 'string' }),
      'seller_cost?': type('string').describe(
        'Cost of goods in your currency as a POSIX-compliant decimal number (internal use only, not shown to buyers)',
      ),
      'shipping?': type({
        'local?': type('boolean').describe('True if you offer local pickup'),
        'rates?': type(
          type({
            'rate?': type({
              amount: type('string').describe(
                'The amount of money being expressed, as a POSIX-compliant decimal number',
              ),
              currency: type(
                "'USD' | 'CAD' | 'EUR' | 'GBP' | 'AUD' | 'JPY' | 'NZD' | 'MXN'",
              ).describe('The currency the money will be expressed in'),
            }),
            'region_code?': type('string').describe(
              'Country code or subregion/superregion code. Full list of codes at /api/shipping/regions',
            ),
          }),
        )
          .array()
          .describe('List of shipping rates. Set to null to clear rates.'),
      }),
      'shipping_profile_id?': type('string').describe("id of a shop's shipping profile"),
      'shipping_profile_name?': type('string').describe(
        'DEPRECATED, please use shipping_profile_id. Name of a shipping profile',
      ),
      'sku?': type('string').describe('Unique identifier for product'),
      'sold_as_is?': type('boolean').describe('This item is sold As-Is and cannot be returned'),
      'storage_location?': type('string').describe(
        'Internal note used by sellers to back reference their catalog system when entering a listing',
      ),
      'tax_exempt?': type('boolean').describe('Listing is exempt from taxes / VAT'),
      'title?': type('string').describe('Title of your listing'),
      'upc?': type('string').describe('Valid UPC code'),
      'upc_does_not_apply?': type('boolean').describe(
        'True if a brand new product has no UPC code, ie for a handmade or custom item',
      ),
      'videos?': type(type({ link: type('string').describe('Valid YouTube url') }))
        .array()
        .describe('List of YouTube video urls. Note: ONLY ONE ALLOWED'),
      'year?': type('string').describe('Supports many formats. Ex: 1979, mid-70s, late 90s'),
    })['~standard'],
  },
})

export const deleteListingsSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
})

export const getListingsSlugEditHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
})

export const postListingsSlugFlagHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'description?': type('string').describe(
        'User input description specifying what is flag-worthy about this listing',
      ),
      reason: type('string').describe(
        "Valid reasons: 'Sexuality/nudity', 'Hateful or inappropriate speech', 'Item not as described or potential fraud', 'Trademark infringement', 'Other'",
      ),
    })['~standard'],
  },
})

export const getListingsSlugReviewsHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
})

export const postListingsSlugReviewsHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
})

export const getListingsSlugSimilarListingsHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
})

export const getMyAccountHandler = defineHandler({})

export const putMyAccountHandler = defineHandler({
  json: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getMyAddressesHandler = defineHandler({})

export const postMyAddressesHandler = defineHandler({})

export const putMyAddressesAddressIdHandler = defineHandler({
  param: { '~standard': type({ address_id: 'string' })['~standard'] },
})

export const deleteMyAddressesAddressIdHandler = defineHandler({
  param: { '~standard': type({ address_id: 'string' })['~standard'] },
})

export const getMyConversationsHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postMyConversationsHandler = defineHandler({
  json: {
    '~standard': type({
      body: type('string').describe('The body of the message'),
      'cloudinary_photos?': type('string[]').describe(
        'An array of cloudinary data hashes (Reverb internal use only).',
      ),
      'listing_id?': type('number.integer').describe('The id of the listing being discussed'),
      'recipient_id?': type('number.integer').describe(
        'The id of the user you are trying to contact',
      ),
      'recipient_uuid?': type('string').describe('The uuid of the user you are trying to contact'),
      'shop_id?': type('string').describe('The id of the shop you are trying to contact'),
    })['~standard'],
  },
})

export const postMyConversationsConversationIdMessagesHandler = defineHandler({
  param: { '~standard': type({ conversation_id: 'string' })['~standard'] },
  json: { '~standard': type({ body: 'string' })['~standard'] },
})

export const getMyConversationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const putMyConversationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'read?': type('boolean').describe('Should the conversation be marked as read'),
    })['~standard'],
  },
})

export const getMyCountsHandler = defineHandler({})

export const postMyCuratedSetProductProductIdHandler = defineHandler({
  param: { '~standard': type({ product_id: 'string' })['~standard'] },
})

export const deleteMyCuratedSetProductProductIdHandler = defineHandler({
  param: { '~standard': type({ product_id: 'string' })['~standard'] },
})

export const getMyFeedHandler = defineHandler({})

export const getMyFeedCustomizeHandler = defineHandler({})

export const getMyFeedGridHandler = defineHandler({})

export const getMyFeedbackReceivedHandler = defineHandler({})

export const getMyFeedbackSentHandler = defineHandler({})

export const getMyFollowsHandler = defineHandler({})

export const getMyFollowsArticlesHandler = defineHandler({})

export const postMyFollowsArticlesHandler = defineHandler({
  json: { '~standard': type({ category_uuids: 'string' })['~standard'] },
})

export const getMyFollowsBrandsSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
})

export const postMyFollowsBrandsSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
})

export const deleteMyFollowsBrandsSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
})

export const getMyFollowsCategoriesCategorySubcategoryHandler = defineHandler({
  param: { '~standard': type({ category: 'string', subcategory: 'string' })['~standard'] },
})

export const postMyFollowsCategoriesCategorySubcategoryHandler = defineHandler({
  param: { '~standard': type({ category: 'string', subcategory: 'string' })['~standard'] },
})

export const deleteMyFollowsCategoriesCategorySubcategoryHandler = defineHandler({
  param: { '~standard': type({ category: 'string', subcategory: 'string' })['~standard'] },
})

export const getMyFollowsCategoriesIdentifierHandler = defineHandler({
  param: { '~standard': type({ identifier: 'string' })['~standard'] },
})

export const postMyFollowsCategoriesIdentifierHandler = defineHandler({
  param: { '~standard': type({ identifier: 'string' })['~standard'] },
})

export const deleteMyFollowsCategoriesIdentifierHandler = defineHandler({
  param: { '~standard': type({ identifier: 'string' })['~standard'] },
})

export const postMyFollowsCategoriesUuidHandler = defineHandler({
  param: { '~standard': type({ uuid: 'string' })['~standard'] },
})

export const getMyFollowsCollectionsSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
})

export const postMyFollowsCollectionsSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
})

export const deleteMyFollowsCollectionsSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
})

export const getMyFollowsHandpickedSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
})

export const postMyFollowsHandpickedSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
})

export const deleteMyFollowsHandpickedSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
})

export const getMyFollowsSearchHandler = defineHandler({})

export const postMyFollowsSearchHandler = defineHandler({
  json: {
    '~standard': type({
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
      'ships_to?': type('string').describe('Limit search to items that ship to this country code'),
      'shop?': type('string').describe('Slug of shop to search'),
      'shop_id?': type('string').describe('ID of shop to search'),
      'watchers_count_min?': type('number.integer').describe(
        'Minimum number of watchers (used to find popular items)',
      ),
      'year_max?': type('number.integer').describe('Maximum year of manufacture'),
      'year_min?': type('number.integer').describe('Minumum year of manufacture'),
    })['~standard'],
  },
})

export const getMyFollowsShopsSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
})

export const postMyFollowsShopsSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
})

export const deleteMyFollowsShopsSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
})

export const deleteMyFollowsFollowIdHandler = defineHandler({
  param: { '~standard': type({ follow_id: 'string' })['~standard'] },
})

export const postMyFollowsFollowIdAlertHandler = defineHandler({
  param: { '~standard': type({ follow_id: 'string' })['~standard'] },
})

export const deleteMyFollowsFollowIdAlertHandler = defineHandler({
  param: { '~standard': type({ follow_id: 'string' })['~standard'] },
})

export const getMyListingsHandler = defineHandler({
  query: {
    '~standard': type({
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
      'accepts_gift_cards?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    })['~standard'],
  },
})

export const getMyListingsDraftsHandler = defineHandler({
  query: {
    '~standard': type({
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
      'accepts_gift_cards?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    })['~standard'],
  },
})

export const getMyListingsNegotiationsHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const putMyListingsSlugStateEndHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
  json: {
    '~standard': type({
      reason: type("'not_sold' | 'reverb_sale'").describe(
        'The reason this listing is being ended. Valid reasons: ["not_sold", "reverb_sale"].',
      ),
    })['~standard'],
  },
})

export const getMyListsHandler = defineHandler({})

export const getMyNegotiationsBuyingHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getMyNegotiationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postMyNegotiationsIdAcceptHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'message?': type('string').describe('Message to include with accepted offer'),
    })['~standard'],
  },
})

export const postMyNegotiationsIdCounterHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postMyNegotiationsIdDeclineHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getMyOrdersAwaitingFeedbackHandler = defineHandler({})

export const getMyOrdersBuyingAllHandler = defineHandler({})

export const getMyOrdersBuyingByUuidUuidHandler = defineHandler({
  param: { '~standard': type({ uuid: 'string' })['~standard'] },
})

export const getMyOrdersBuyingUnpaidHandler = defineHandler({})

export const getMyOrdersBuyingIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postMyOrdersBuyingIdMarkReceivedHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getMyOrdersSellingAllHandler = defineHandler({})

export const getMyOrdersSellingAwaitingShipmentHandler = defineHandler({})

export const getMyOrdersSellingBuyerHistoryBuyerIdHandler = defineHandler({
  param: { '~standard': type({ buyer_id: 'string' })['~standard'] },
})

export const getMyOrdersSellingByUuidUuidHandler = defineHandler({
  param: { '~standard': type({ uuid: 'string' })['~standard'] },
})

export const getMyOrdersSellingUnpaidHandler = defineHandler({})

export const getMyOrdersSellingIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postMyOrdersSellingIdMarkPickedUpHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({ 'date?': type('string').describe('Date the item was picked up.') })[
      '~standard'
    ],
  },
})

export const postMyOrdersSellingIdShipHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      provider: type('string').describe(
        'Shipping provider: One of UPS, USPS, FedEx, DHL Deutschland, DHLExpress, DHLGlobalMail, DHL, Canada Post, CanPar, Royal Mail, PostNL, Australia Post, EMS, La Poste - Colissimo, China Post, GLS, Parcelforce, Purolator, Interlogistica, Correos España, Ukraine Post, DPD Germany, DPD UK, DPD France, Hermes, TNT, Other',
      ),
      send_notification: type('boolean').describe(
        'Should we send an email notification to the buyer',
      ),
      tracking_number: type('string').describe('Tracking number provided by the shipping provider'),
    })['~standard'],
  },
})

export const postMyOrdersSellingOrderIdRefundRequestsHandler = defineHandler({
  param: { '~standard': type({ order_id: 'string' })['~standard'] },
})

export const getMyPaymentsSellingHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getMyPaymentsSellingIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getMyPayoutsHandler = defineHandler({})

export const getMyPayoutsIdLineItemsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getMyRefundRequestsSellingHandler = defineHandler({})

export const putMyRefundRequestsSellingIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getMyViewedListingsHandler = defineHandler({})

export const getMyWishlistHandler = defineHandler({})

export const putMyWishlistIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const deleteMyWishlistIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getOrdersOrderIdFeedbackBuyerHandler = defineHandler({
  param: { '~standard': type({ order_id: 'string' })['~standard'] },
})

export const postOrdersOrderIdFeedbackBuyerHandler = defineHandler({
  param: { '~standard': type({ order_id: 'string' })['~standard'] },
})

export const getOrdersOrderIdFeedbackSellerHandler = defineHandler({
  param: { '~standard': type({ order_id: 'string' })['~standard'] },
})

export const postOrdersOrderIdFeedbackSellerHandler = defineHandler({
  param: { '~standard': type({ order_id: 'string' })['~standard'] },
})

export const getPaymentMethodsHandler = defineHandler({})

export const getPriceguideIdTransactionsSummaryHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'number_of_months?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'condition?': 'string',
    })['~standard'],
  },
})

export const getProductsReviewsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const putProductsReviewsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'body?': type('string').describe('Content of the review'),
      'rating?': type('number.integer').describe('Rating from 1 to 5'),
      'title?': type('string').describe('Title for the review'),
    })['~standard'],
  },
})

export const getProductsSlugReviewsHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
})

export const postProductsSlugReviewsHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
})

export const getSalesReverbHandler = defineHandler({})

export const getSalesSellerHandler = defineHandler({})

export const postSalesSaleIdListingsHandler = defineHandler({
  param: { '~standard': type({ sale_id: 'string' })['~standard'] },
})

export const deleteSalesSaleIdListingsHandler = defineHandler({
  param: { '~standard': type({ sale_id: 'string' })['~standard'] },
})

export const getSalesSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
})

export const getShippingProvidersHandler = defineHandler({})

export const getShippingRegionsHandler = defineHandler({})

export const getShopHandler = defineHandler({})

export const putShopHandler = defineHandler({
  json: {
    '~standard': type({
      'address?': type({
        'country_code?': 'string',
        'extended_address?': 'string',
        'locality?': 'string',
        'name?': 'string',
        'phone?': 'string',
        'postal_code?': 'string',
        'region?': 'string',
        'street_address?': 'string',
      }),
      'currency?': "'USD' | 'CAD' | 'EUR' | 'GBP' | 'AUD' | 'JPY' | 'NZD' | 'MXN'",
      'description?': 'string',
      'legal_country_code?': type.enumerated(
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
      ),
      'legal_country_code_confirmed?': 'true',
      'name?': 'string',
      'payment_policy?': 'string',
      'return_policy?': 'string',
      'shipping_policy?': 'string',
      'shop_type?': "'individual' | 'business'",
      'website?': 'string',
    })['~standard'],
  },
})

export const getShopListingConditionsHandler = defineHandler({})

export const getShopPaymentMethodsHandler = defineHandler({})

export const getShopVacationHandler = defineHandler({})

export const postShopVacationHandler = defineHandler({})

export const deleteShopVacationHandler = defineHandler({})

export const getShopsIdStorefrontsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getShopsShopIdShippingProfilesHandler = defineHandler({
  param: { '~standard': type({ shop_id: 'string' })['~standard'] },
})

export const getShopsSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'include_listing_count?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
})

export const getShopsSlugFeedbackHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
})

export const getShopsSlugFeedbackBuyerHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
})

export const getShopsSlugFeedbackSellerHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
})

export const getWantsHandler = defineHandler({})

export const putWantsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const deleteWantsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getWebhooksRegistrationsHandler = defineHandler({})

export const postWebhooksRegistrationsHandler = defineHandler({
  json: {
    '~standard': type({
      topic: type(
        "'listings/update' | 'listings/publish' | 'listings/bumps-ran-out' | 'orders/create' | 'orders/update' | 'payments/create' | 'payments/update' | 'app/uninstalled'",
      ).describe(
        'Valid values: listings/update, listings/publish, listings/bumps-ran-out, orders/create, orders/update, payments/create, payments/update, app/uninstalled',
      ),
      url: 'string',
    })['~standard'],
  },
})

export const getWebhooksRegistrationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const deleteWebhooksRegistrationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})
