import { defineHandler } from 'hono/factory'
import * as z from 'zod'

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
      schema: z.object({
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
    },
  },
  description: 'the content of the request',
}
export const Body2RequestBody = {
  content: { 'application/json': { schema: z.object({ body: z.string() }) } },
  description: 'the content of the request',
}
export const Body3RequestBody = {
  content: {
    'application/json': {
      schema: z.object({
        message: z
          .string()
          .meta({ description: 'Message to include with counter offer' })
          .exactOptional(),
        price: z.string().meta({ description: 'Offer price' }),
        shipping_price: z
          .string()
          .meta({ description: 'Shipping price (sellers only)' })
          .exactOptional(),
      }),
    },
  },
  description: 'the content of the request',
}

export const getArticlesHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(24)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    query: z.string().exactOptional(),
    exclude_featured: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getArticlesCategoriesHandler = defineHandler({})

export const getCategoriesHandler = defineHandler({})

export const getCategoriesFlatHandler = defineHandler({})

export const getCategoriesTaxonomyHandler = defineHandler({})

export const getCategoriesProductTypeCategoryHandler = defineHandler({
  param: z.object({ product_type: z.string(), category: z.string() }),
})

export const getCategoriesUuidHandler = defineHandler({ param: z.object({ uuid: z.string() }) })

export const getComparisonShoppingPagesHandler = defineHandler({})

export const getComparisonShoppingPagesFindHandler = defineHandler({
  query: z.object({ id: z.string().exactOptional(), slug: z.string().exactOptional() }),
})

export const getComparisonShoppingPagesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getComparisonShoppingPagesIdListingsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    condition: z.string(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(24)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getComparisonShoppingPagesIdReviewsHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postConversationsConversationIdOfferHandler = defineHandler({
  param: z.object({ conversation_id: z.string() }),
  json: z.object({
    country_code: z.string().exactOptional(),
    layaway_terms_slug: z.string().exactOptional(),
    message: z
      .string()
      .meta({ description: 'Message to include with counter offer' })
      .exactOptional(),
    offer_items: z
      .array(z.object({ listing_id: z.string(), price: z.string(), shipping_price: z.string() }))
      .exactOptional(),
    price: z
      .object({
        amount: z
          .string()
          .meta({
            description: 'The amount of money being expressed, as a POSIX-compliant decimal number',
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
            description: 'The amount of money being expressed, as a POSIX-compliant decimal number',
          }),
        currency: z
          .enum(['USD', 'CAD', 'EUR', 'GBP', 'AUD', 'JPY', 'NZD', 'MXN'])
          .meta({ description: 'The currency the money will be expressed in' }),
      })
      .meta({ description: 'Shipping price (sellers only)' })
      .exactOptional(),
  }),
})

export const postConversationsIdOfferHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({
    message: z
      .string()
      .meta({ description: 'Message to include with counter offer' })
      .exactOptional(),
    price: z.string().meta({ description: 'Offer price' }),
    shipping_price: z
      .string()
      .meta({ description: 'Shipping price (sellers only)' })
      .exactOptional(),
  }),
})

export const getCountriesHandler = defineHandler({})

export const getCspsHandler = defineHandler({})

export const getCspsCategoriesHandler = defineHandler({})

export const getCspsFindHandler = defineHandler({
  query: z.object({ id: z.string().exactOptional(), slug: z.string().exactOptional() }),
})

export const getCspsIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getCuratedSetsSlugHandler = defineHandler({ param: z.object({ slug: z.string() }) })

export const getCurrenciesDisplayHandler = defineHandler({})

export const getCurrenciesListingHandler = defineHandler({})

export const getFeedbackFeedbackIdHandler = defineHandler({
  param: z.object({ feedback_id: z.string() }),
})

export const getHandpickedSlugHandler = defineHandler({
  param: z.object({ slug: z.string() }),
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    year_min: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(24)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getListingConditionsHandler = defineHandler({})

export const getListingsHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    year_min: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(24)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const postListingsHandler = defineHandler({
  json: z.object({
    categories: z
      .array(
        z.object({
          uuid: z
            .string()
            .meta({ description: 'UUID of the category for this listing.' })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    condition: z
      .object({
        uuid: z
          .enum([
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
          ])
          .meta({ description: 'Condition UUID' }),
      })
      .meta({ description: 'Condition' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Product description. Please keep formatting to a minimum.' })
      .exactOptional(),
    exclusive_channel: z
      .enum(['seller_site', 'reverb', 'none'])
      .meta({
        description:
          "Currently for users of seller sites only, this allows you to have a listing available only to your seller site by setting this to 'seller_site'",
      })
      .exactOptional(),
    finish: z.string().meta({ description: "Finish, e.g. 'Sunburst'" }).exactOptional(),
    has_inventory: z
      .boolean()
      .meta({ description: 'Set true if selling more than one' })
      .exactOptional(),
    inventory: z
      .int()
      .meta({
        description:
          'Number of items available for sale. Reverb will increment and decrement automatically.',
      })
      .exactOptional(),
    location: z
      .object({
        country_code: z.string().meta({ description: 'Ex: US' }).exactOptional(),
        locality: z.string().meta({ description: 'Ex: Chicago' }).exactOptional(),
        region: z.string().meta({ description: 'Ex: IL' }).exactOptional(),
      })
      .exactOptional(),
    make: z.string().meta({ description: 'ex: Fender, Gibson' }).exactOptional(),
    model: z.string().meta({ description: 'ex: Stratocaster, SG' }).exactOptional(),
    multi_item: z
      .boolean()
      .meta({ description: 'Specifies if the listing is a bundle of multiple individual items' })
      .exactOptional(),
    offers_enabled: z
      .boolean()
      .meta({ description: 'Whether the listing accepts negotiated offers (default: true)' })
      .exactOptional(),
    origin_country_code: z
      .string()
      .meta({ description: 'Country of origin/manufacture, ISO code (e.g: US)' })
      .exactOptional(),
    photos: z
      .array(z.string())
      .meta({ description: "An array of image URLs. Ex: ['http://my.site.com/image.jpg']" })
      .exactOptional(),
    preorder_info: z
      .object({
        lead_time: z
          .int()
          .meta({
            description:
              'The amount of time before the item will be ready to ship. When lead_time is submitted it is converted into days and added to the current date to produce `estimated_ship_date` in the response body of the request.',
          })
          .exactOptional(),
        lead_time_unit: z
          .enum(['days', 'weeks'])
          .meta({ description: 'The unit of time which lead_time is measured in' }),
        ship_date: z
          .string()
          .meta({
            description:
              'The date the item will be available to ship. In the response body of the request, `estimated_ship_date`, will be the same as ship_date. Date must be ISO8601 format - e.g: 2015-04-09T10:52:23-00:00.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Create or update a preorder listing. Requires opt-in. Please contact sales@reverb.com if you would like to activate this feature.',
      })
      .exactOptional(),
    price: z
      .object({
        amount: z
          .string()
          .meta({
            description: 'The amount of money being expressed, as a POSIX-compliant decimal number',
          }),
        currency: z
          .enum(['USD', 'CAD', 'EUR', 'GBP', 'AUD', 'JPY', 'NZD', 'MXN'])
          .meta({ description: 'The currency the money will be expressed in' }),
      })
      .exactOptional(),
    prop_65_warning: z
      .string()
      .meta({
        description:
          "If your listing contains chemicals that are required to be reported under California Prop 65, please provide your warning statement. We will add the required 'Warning' label and link to California's information page, so you only need to provide the body of the warning. For more information, see https://www.p65warnings.ca.gov/new-proposition-65-warnings",
      })
      .exactOptional(),
    publish: z.boolean().meta({ description: 'Publish your listing if draft' }).exactOptional(),
    seller: z.object({ paypal_email: z.string().exactOptional() }).exactOptional(),
    seller_cost: z
      .string()
      .meta({
        description:
          'Cost of goods in your currency as a POSIX-compliant decimal number (internal use only, not shown to buyers)',
      })
      .exactOptional(),
    shipping: z
      .object({
        local: z.boolean().meta({ description: 'True if you offer local pickup' }).exactOptional(),
        rates: z
          .array(
            z.object({
              rate: z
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
              region_code: z
                .string()
                .meta({
                  description:
                    'Country code or subregion/superregion code. Full list of codes at /api/shipping/regions',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'List of shipping rates. Set to null to clear rates.' })
          .exactOptional(),
      })
      .exactOptional(),
    shipping_profile_id: z
      .string()
      .meta({ description: "id of a shop's shipping profile" })
      .exactOptional(),
    shipping_profile_name: z
      .string()
      .meta({
        description: 'DEPRECATED, please use shipping_profile_id. Name of a shipping profile',
      })
      .exactOptional(),
    sku: z.string().meta({ description: 'Unique identifier for product' }).exactOptional(),
    sold_as_is: z
      .boolean()
      .meta({ description: 'This item is sold As-Is and cannot be returned' })
      .exactOptional(),
    storage_location: z
      .string()
      .meta({
        description:
          'Internal note used by sellers to back reference their catalog system when entering a listing',
      })
      .exactOptional(),
    tax_exempt: z
      .boolean()
      .meta({ description: 'Listing is exempt from taxes / VAT' })
      .exactOptional(),
    title: z.string().meta({ description: 'Title of your listing' }).exactOptional(),
    upc: z.string().meta({ description: 'Valid UPC code' }).exactOptional(),
    upc_does_not_apply: z
      .boolean()
      .meta({
        description:
          'True if a brand new product has no UPC code, ie for a handmade or custom item',
      })
      .exactOptional(),
    videos: z
      .array(z.object({ link: z.string().meta({ description: 'Valid YouTube url' }) }))
      .meta({ description: 'List of YouTube video urls. Note: ONLY ONE ALLOWED' })
      .exactOptional(),
    year: z
      .string()
      .meta({ description: 'Supports many formats. Ex: 1979, mid-70s, late 90s' })
      .exactOptional(),
  }),
})

export const getListingsAllHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    year_min: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(24)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getListingsFacetsSellerLocationHandler = defineHandler({})

export const getListingsIdNegotiationHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postListingsIdOfferHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({
    message: z
      .string()
      .meta({ description: 'Message to include with counter offer' })
      .exactOptional(),
    price: z.string().meta({ description: 'Offer price' }),
    shipping_price: z
      .string()
      .meta({ description: 'Shipping price (sellers only)' })
      .exactOptional(),
  }),
})

export const getListingsListingIdBumpHandler = defineHandler({
  param: z.object({ listing_id: z.string() }),
})

export const postListingsListingIdBumpBudgetTypeHandler = defineHandler({
  param: z.object({ listing_id: z.string(), budget_type: z.string() }),
})

export const postListingsListingIdConversationsHandler = defineHandler({
  param: z.object({ listing_id: z.string() }),
  json: z.object({ body: z.string() }),
})

export const getListingsListingIdImagesHandler = defineHandler({
  param: z.object({ listing_id: z.string() }),
})

export const deleteListingsListingIdImagesImageIdHandler = defineHandler({
  param: z.object({ listing_id: z.string(), image_id: z.string() }),
})

export const getListingsListingIdSalesHandler = defineHandler({
  param: z.object({ listing_id: z.string() }),
})

export const getListingsSlugHandler = defineHandler({ param: z.object({ slug: z.string() }) })

export const putListingsSlugHandler = defineHandler({
  param: z.object({ slug: z.string() }),
  json: z.object({
    categories: z
      .array(
        z.object({
          uuid: z
            .string()
            .meta({ description: 'UUID of the category for this listing.' })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    condition: z
      .object({
        uuid: z
          .enum([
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
          ])
          .meta({ description: 'Condition UUID' }),
      })
      .meta({ description: 'Condition' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Product description. Please keep formatting to a minimum.' })
      .exactOptional(),
    exclusive_channel: z
      .enum(['seller_site', 'reverb', 'none'])
      .meta({
        description:
          "Currently for users of seller sites only, this allows you to have a listing available only to your seller site by setting this to 'seller_site'",
      })
      .exactOptional(),
    finish: z.string().meta({ description: "Finish, e.g. 'Sunburst'" }).exactOptional(),
    has_inventory: z
      .boolean()
      .meta({ description: 'Set true if selling more than one' })
      .exactOptional(),
    inventory: z
      .int()
      .meta({
        description:
          'Number of items available for sale. Reverb will increment and decrement automatically.',
      })
      .exactOptional(),
    location: z
      .object({
        country_code: z.string().meta({ description: 'Ex: US' }).exactOptional(),
        locality: z.string().meta({ description: 'Ex: Chicago' }).exactOptional(),
        region: z.string().meta({ description: 'Ex: IL' }).exactOptional(),
      })
      .exactOptional(),
    make: z.string().meta({ description: 'ex: Fender, Gibson' }).exactOptional(),
    model: z.string().meta({ description: 'ex: Stratocaster, SG' }).exactOptional(),
    multi_item: z
      .boolean()
      .meta({ description: 'Specifies if the listing is a bundle of multiple individual items' })
      .exactOptional(),
    offers_enabled: z
      .boolean()
      .meta({ description: 'Whether the listing accepts negotiated offers (default: true)' })
      .exactOptional(),
    origin_country_code: z
      .string()
      .meta({ description: 'Country of origin/manufacture, ISO code (e.g: US)' })
      .exactOptional(),
    photos: z
      .array(z.string())
      .meta({ description: "An array of image URLs. Ex: ['http://my.site.com/image.jpg']" })
      .exactOptional(),
    preorder_info: z
      .object({
        lead_time: z
          .int()
          .meta({
            description:
              'The amount of time before the item will be ready to ship. When lead_time is submitted it is converted into days and added to the current date to produce `estimated_ship_date` in the response body of the request.',
          })
          .exactOptional(),
        lead_time_unit: z
          .enum(['days', 'weeks'])
          .meta({ description: 'The unit of time which lead_time is measured in' }),
        ship_date: z
          .string()
          .meta({
            description:
              'The date the item will be available to ship. In the response body of the request, `estimated_ship_date`, will be the same as ship_date. Date must be ISO8601 format - e.g: 2015-04-09T10:52:23-00:00.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Create or update a preorder listing. Requires opt-in. Please contact sales@reverb.com if you would like to activate this feature.',
      })
      .exactOptional(),
    price: z
      .object({
        amount: z
          .string()
          .meta({
            description: 'The amount of money being expressed, as a POSIX-compliant decimal number',
          }),
        currency: z
          .enum(['USD', 'CAD', 'EUR', 'GBP', 'AUD', 'JPY', 'NZD', 'MXN'])
          .meta({ description: 'The currency the money will be expressed in' }),
      })
      .exactOptional(),
    prop_65_warning: z
      .string()
      .meta({
        description:
          "If your listing contains chemicals that are required to be reported under California Prop 65, please provide your warning statement. We will add the required 'Warning' label and link to California's information page, so you only need to provide the body of the warning. For more information, see https://www.p65warnings.ca.gov/new-proposition-65-warnings",
      })
      .exactOptional(),
    publish: z.boolean().meta({ description: 'Publish your listing if draft' }).exactOptional(),
    seller: z.object({ paypal_email: z.string().exactOptional() }).exactOptional(),
    seller_cost: z
      .string()
      .meta({
        description:
          'Cost of goods in your currency as a POSIX-compliant decimal number (internal use only, not shown to buyers)',
      })
      .exactOptional(),
    shipping: z
      .object({
        local: z.boolean().meta({ description: 'True if you offer local pickup' }).exactOptional(),
        rates: z
          .array(
            z.object({
              rate: z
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
              region_code: z
                .string()
                .meta({
                  description:
                    'Country code or subregion/superregion code. Full list of codes at /api/shipping/regions',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'List of shipping rates. Set to null to clear rates.' })
          .exactOptional(),
      })
      .exactOptional(),
    shipping_profile_id: z
      .string()
      .meta({ description: "id of a shop's shipping profile" })
      .exactOptional(),
    shipping_profile_name: z
      .string()
      .meta({
        description: 'DEPRECATED, please use shipping_profile_id. Name of a shipping profile',
      })
      .exactOptional(),
    sku: z.string().meta({ description: 'Unique identifier for product' }).exactOptional(),
    sold_as_is: z
      .boolean()
      .meta({ description: 'This item is sold As-Is and cannot be returned' })
      .exactOptional(),
    storage_location: z
      .string()
      .meta({
        description:
          'Internal note used by sellers to back reference their catalog system when entering a listing',
      })
      .exactOptional(),
    tax_exempt: z
      .boolean()
      .meta({ description: 'Listing is exempt from taxes / VAT' })
      .exactOptional(),
    title: z.string().meta({ description: 'Title of your listing' }).exactOptional(),
    upc: z.string().meta({ description: 'Valid UPC code' }).exactOptional(),
    upc_does_not_apply: z
      .boolean()
      .meta({
        description:
          'True if a brand new product has no UPC code, ie for a handmade or custom item',
      })
      .exactOptional(),
    videos: z
      .array(z.object({ link: z.string().meta({ description: 'Valid YouTube url' }) }))
      .meta({ description: 'List of YouTube video urls. Note: ONLY ONE ALLOWED' })
      .exactOptional(),
    year: z
      .string()
      .meta({ description: 'Supports many formats. Ex: 1979, mid-70s, late 90s' })
      .exactOptional(),
  }),
})

export const deleteListingsSlugHandler = defineHandler({ param: z.object({ slug: z.string() }) })

export const getListingsSlugEditHandler = defineHandler({ param: z.object({ slug: z.string() }) })

export const postListingsSlugFlagHandler = defineHandler({
  param: z.object({ slug: z.string() }),
  json: z.object({
    description: z
      .string()
      .meta({
        description: 'User input description specifying what is flag-worthy about this listing',
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({
        description:
          "Valid reasons: 'Sexuality/nudity', 'Hateful or inappropriate speech', 'Item not as described or potential fraud', 'Trademark infringement', 'Other'",
      }),
  }),
})

export const getListingsSlugReviewsHandler = defineHandler({
  param: z.object({ slug: z.string() }),
})

export const postListingsSlugReviewsHandler = defineHandler({
  param: z.object({ slug: z.string() }),
})

export const getListingsSlugSimilarListingsHandler = defineHandler({
  param: z.object({ slug: z.string() }),
})

export const getMyAccountHandler = defineHandler({})

export const putMyAccountHandler = defineHandler({
  json: z.object({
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
})

export const getMyAddressesHandler = defineHandler({})

export const postMyAddressesHandler = defineHandler({})

export const putMyAddressesAddressIdHandler = defineHandler({
  param: z.object({ address_id: z.string() }),
})

export const deleteMyAddressesAddressIdHandler = defineHandler({
  param: z.object({ address_id: z.string() }),
})

export const getMyConversationsHandler = defineHandler({
  query: z.object({
    search: z.string().exactOptional(),
    unread_only: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(24)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const postMyConversationsHandler = defineHandler({
  json: z.object({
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
})

export const postMyConversationsConversationIdMessagesHandler = defineHandler({
  param: z.object({ conversation_id: z.string() }),
  json: z.object({ body: z.string() }),
})

export const getMyConversationsIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const putMyConversationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({
    read: z
      .boolean()
      .meta({ description: 'Should the conversation be marked as read' })
      .exactOptional(),
  }),
})

export const getMyCountsHandler = defineHandler({})

export const postMyCuratedSetProductProductIdHandler = defineHandler({
  param: z.object({ product_id: z.string() }),
})

export const deleteMyCuratedSetProductProductIdHandler = defineHandler({
  param: z.object({ product_id: z.string() }),
})

export const getMyFeedHandler = defineHandler({})

export const getMyFeedCustomizeHandler = defineHandler({})

export const getMyFeedGridHandler = defineHandler({})

export const getMyFeedbackReceivedHandler = defineHandler({})

export const getMyFeedbackSentHandler = defineHandler({})

export const getMyFollowsHandler = defineHandler({})

export const getMyFollowsArticlesHandler = defineHandler({})

export const postMyFollowsArticlesHandler = defineHandler({
  json: z.object({ category_uuids: z.string() }),
})

export const getMyFollowsBrandsSlugHandler = defineHandler({
  param: z.object({ slug: z.string() }),
})

export const postMyFollowsBrandsSlugHandler = defineHandler({
  param: z.object({ slug: z.string() }),
})

export const deleteMyFollowsBrandsSlugHandler = defineHandler({
  param: z.object({ slug: z.string() }),
})

export const getMyFollowsCategoriesCategorySubcategoryHandler = defineHandler({
  param: z.object({ category: z.string(), subcategory: z.string() }),
})

export const postMyFollowsCategoriesCategorySubcategoryHandler = defineHandler({
  param: z.object({ category: z.string(), subcategory: z.string() }),
})

export const deleteMyFollowsCategoriesCategorySubcategoryHandler = defineHandler({
  param: z.object({ category: z.string(), subcategory: z.string() }),
})

export const getMyFollowsCategoriesIdentifierHandler = defineHandler({
  param: z.object({ identifier: z.string() }),
})

export const postMyFollowsCategoriesIdentifierHandler = defineHandler({
  param: z.object({ identifier: z.string() }),
})

export const deleteMyFollowsCategoriesIdentifierHandler = defineHandler({
  param: z.object({ identifier: z.string() }),
})

export const postMyFollowsCategoriesUuidHandler = defineHandler({
  param: z.object({ uuid: z.string() }),
})

export const getMyFollowsCollectionsSlugHandler = defineHandler({
  param: z.object({ slug: z.string() }),
})

export const postMyFollowsCollectionsSlugHandler = defineHandler({
  param: z.object({ slug: z.string() }),
})

export const deleteMyFollowsCollectionsSlugHandler = defineHandler({
  param: z.object({ slug: z.string() }),
})

export const getMyFollowsHandpickedSlugHandler = defineHandler({
  param: z.object({ slug: z.string() }),
})

export const postMyFollowsHandpickedSlugHandler = defineHandler({
  param: z.object({ slug: z.string() }),
})

export const deleteMyFollowsHandpickedSlugHandler = defineHandler({
  param: z.object({ slug: z.string() }),
})

export const getMyFollowsSearchHandler = defineHandler({})

export const postMyFollowsSearchHandler = defineHandler({
  json: z.object({
    accepts_gift_cards: z
      .boolean()
      .meta({ description: 'If true, include only items that accept gift cards' })
      .exactOptional(),
    accepts_payment_plans: z
      .boolean()
      .meta({ description: 'If true, only show items that can be purchased with a payment plan' })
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
        description: 'Make(s)/brand of item (e.g. Fender). Can take a single value or an array.',
      })
      .exactOptional(),
    model: z.string().meta({ description: 'Model of item (e.g. Stratocaster)' }).exactOptional(),
    must_not: z
      .string()
      .meta({ description: 'Search term negation. If you want to exclude a term, add it here' })
      .exactOptional(),
    not_ids: z
      .array(z.int())
      .meta({ description: 'Listing ID negation. If you want to exclude a listing, add it here.' })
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
})

export const getMyFollowsShopsSlugHandler = defineHandler({ param: z.object({ slug: z.string() }) })

export const postMyFollowsShopsSlugHandler = defineHandler({
  param: z.object({ slug: z.string() }),
})

export const deleteMyFollowsShopsSlugHandler = defineHandler({
  param: z.object({ slug: z.string() }),
})

export const deleteMyFollowsFollowIdHandler = defineHandler({
  param: z.object({ follow_id: z.string() }),
})

export const postMyFollowsFollowIdAlertHandler = defineHandler({
  param: z.object({ follow_id: z.string() }),
})

export const deleteMyFollowsFollowIdAlertHandler = defineHandler({
  param: z.object({ follow_id: z.string() }),
})

export const getMyListingsHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    year_min: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
})

export const getMyListingsDraftsHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    year_min: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
})

export const getMyListingsNegotiationsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(24)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const putMyListingsSlugStateEndHandler = defineHandler({
  param: z.object({ slug: z.string() }),
  json: z.object({
    reason: z
      .enum(['not_sold', 'reverb_sale'])
      .meta({
        description:
          'The reason this listing is being ended. Valid reasons: ["not_sold", "reverb_sale"].',
      }),
  }),
})

export const getMyListsHandler = defineHandler({})

export const getMyNegotiationsBuyingHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(24)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getMyNegotiationsIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const postMyNegotiationsIdAcceptHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({
    message: z
      .string()
      .meta({ description: 'Message to include with accepted offer' })
      .exactOptional(),
  }),
})

export const postMyNegotiationsIdCounterHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({
    country_code: z.string().exactOptional(),
    layaway_terms_slug: z.string().exactOptional(),
    message: z
      .string()
      .meta({ description: 'Message to include with counter offer' })
      .exactOptional(),
    offer_items: z
      .array(z.object({ listing_id: z.string(), price: z.string(), shipping_price: z.string() }))
      .exactOptional(),
    price: z
      .object({
        amount: z
          .string()
          .meta({
            description: 'The amount of money being expressed, as a POSIX-compliant decimal number',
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
            description: 'The amount of money being expressed, as a POSIX-compliant decimal number',
          }),
        currency: z
          .enum(['USD', 'CAD', 'EUR', 'GBP', 'AUD', 'JPY', 'NZD', 'MXN'])
          .meta({ description: 'The currency the money will be expressed in' }),
      })
      .meta({ description: 'Shipping price (sellers only)' })
      .exactOptional(),
  }),
})

export const postMyNegotiationsIdDeclineHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getMyOrdersAwaitingFeedbackHandler = defineHandler({})

export const getMyOrdersBuyingAllHandler = defineHandler({})

export const getMyOrdersBuyingByUuidUuidHandler = defineHandler({
  param: z.object({ uuid: z.string() }),
})

export const getMyOrdersBuyingUnpaidHandler = defineHandler({})

export const getMyOrdersBuyingIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const postMyOrdersBuyingIdMarkReceivedHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getMyOrdersSellingAllHandler = defineHandler({})

export const getMyOrdersSellingAwaitingShipmentHandler = defineHandler({})

export const getMyOrdersSellingBuyerHistoryBuyerIdHandler = defineHandler({
  param: z.object({ buyer_id: z.string() }),
})

export const getMyOrdersSellingByUuidUuidHandler = defineHandler({
  param: z.object({ uuid: z.string() }),
})

export const getMyOrdersSellingUnpaidHandler = defineHandler({})

export const getMyOrdersSellingIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const postMyOrdersSellingIdMarkPickedUpHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({
    date: z.string().meta({ description: 'Date the item was picked up.' }).exactOptional(),
  }),
})

export const postMyOrdersSellingIdShipHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({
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
})

export const postMyOrdersSellingOrderIdRefundRequestsHandler = defineHandler({
  param: z.object({ order_id: z.string() }),
})

export const getMyPaymentsSellingHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(24)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    created_start_date: z.string().exactOptional(),
    created_end_date: z.string().exactOptional(),
    updated_start_date: z.string().exactOptional(),
    updated_end_date: z.string().exactOptional(),
    order_id: z.string().exactOptional(),
  }),
})

export const getMyPaymentsSellingIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getMyPayoutsHandler = defineHandler({})

export const getMyPayoutsIdLineItemsHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getMyRefundRequestsSellingHandler = defineHandler({})

export const putMyRefundRequestsSellingIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getMyViewedListingsHandler = defineHandler({})

export const getMyWishlistHandler = defineHandler({})

export const putMyWishlistIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const deleteMyWishlistIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getOrdersOrderIdFeedbackBuyerHandler = defineHandler({
  param: z.object({ order_id: z.string() }),
})

export const postOrdersOrderIdFeedbackBuyerHandler = defineHandler({
  param: z.object({ order_id: z.string() }),
})

export const getOrdersOrderIdFeedbackSellerHandler = defineHandler({
  param: z.object({ order_id: z.string() }),
})

export const postOrdersOrderIdFeedbackSellerHandler = defineHandler({
  param: z.object({ order_id: z.string() }),
})

export const getPaymentMethodsHandler = defineHandler({})

export const getPriceguideIdTransactionsSummaryHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    number_of_months: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(3)
      .exactOptional(),
    condition: z.string().default('used').exactOptional(),
  }),
})

export const getProductsReviewsIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const putProductsReviewsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({
    body: z.string().meta({ description: 'Content of the review' }).exactOptional(),
    rating: z.int().meta({ description: 'Rating from 1 to 5' }).exactOptional(),
    title: z.string().meta({ description: 'Title for the review' }).exactOptional(),
  }),
})

export const getProductsSlugReviewsHandler = defineHandler({
  param: z.object({ slug: z.string() }),
})

export const postProductsSlugReviewsHandler = defineHandler({
  param: z.object({ slug: z.string() }),
})

export const getSalesReverbHandler = defineHandler({})

export const getSalesSellerHandler = defineHandler({})

export const postSalesSaleIdListingsHandler = defineHandler({
  param: z.object({ sale_id: z.string() }),
})

export const deleteSalesSaleIdListingsHandler = defineHandler({
  param: z.object({ sale_id: z.string() }),
})

export const getSalesSlugHandler = defineHandler({ param: z.object({ slug: z.string() }) })

export const getShippingProvidersHandler = defineHandler({})

export const getShippingRegionsHandler = defineHandler({})

export const getShopHandler = defineHandler({})

export const putShopHandler = defineHandler({
  json: z.object({
    address: z
      .object({
        country_code: z.string().exactOptional(),
        extended_address: z.string().exactOptional(),
        locality: z.string().exactOptional(),
        name: z.string().exactOptional(),
        phone: z.string().exactOptional(),
        postal_code: z.string().exactOptional(),
        region: z.string().exactOptional(),
        street_address: z.string().exactOptional(),
      })
      .exactOptional(),
    currency: z.enum(['USD', 'CAD', 'EUR', 'GBP', 'AUD', 'JPY', 'NZD', 'MXN']).exactOptional(),
    description: z.string().exactOptional(),
    legal_country_code: z
      .enum([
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
      ])
      .exactOptional(),
    legal_country_code_confirmed: z.literal(true).exactOptional(),
    name: z.string().exactOptional(),
    payment_policy: z.string().exactOptional(),
    return_policy: z.string().exactOptional(),
    shipping_policy: z.string().exactOptional(),
    shop_type: z.enum(['individual', 'business']).exactOptional(),
    website: z.string().exactOptional(),
  }),
})

export const getShopListingConditionsHandler = defineHandler({})

export const getShopPaymentMethodsHandler = defineHandler({})

export const getShopVacationHandler = defineHandler({})

export const postShopVacationHandler = defineHandler({})

export const deleteShopVacationHandler = defineHandler({})

export const getShopsIdStorefrontsHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getShopsShopIdShippingProfilesHandler = defineHandler({
  param: z.object({ shop_id: z.string() }),
})

export const getShopsSlugHandler = defineHandler({
  param: z.object({ slug: z.string() }),
  query: z.object({ include_listing_count: z.stringbool().exactOptional() }),
})

export const getShopsSlugFeedbackHandler = defineHandler({ param: z.object({ slug: z.string() }) })

export const getShopsSlugFeedbackBuyerHandler = defineHandler({
  param: z.object({ slug: z.string() }),
})

export const getShopsSlugFeedbackSellerHandler = defineHandler({
  param: z.object({ slug: z.string() }),
})

export const getWantsHandler = defineHandler({})

export const putWantsIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const deleteWantsIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getWebhooksRegistrationsHandler = defineHandler({})

export const postWebhooksRegistrationsHandler = defineHandler({
  json: z.object({
    topic: z
      .enum([
        'listings/update',
        'listings/publish',
        'listings/bumps-ran-out',
        'orders/create',
        'orders/update',
        'payments/create',
        'payments/update',
        'app/uninstalled',
      ])
      .meta({
        description:
          'Valid values: listings/update, listings/publish, listings/bumps-ran-out, orders/create, orders/update, payments/create, payments/update, app/uninstalled',
      }),
    url: z.string(),
  }),
})

export const getWebhooksRegistrationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const deleteWebhooksRegistrationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})
