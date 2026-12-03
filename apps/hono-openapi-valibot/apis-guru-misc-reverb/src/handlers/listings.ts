import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const listingsHandler = new Hono()
  .get(
    '/listings',
    describeRoute({
      description:
        'Default search of listings includes only used & handmade. Add a filter to view all listings or use the /listings/all endpoint.',
      responses: { default: { description: 'Unexpected error' } },
      summary:
        'Default search of listings includes only used & handmade. Add a filter to view all listings or use the /listings/all endpoint.',
      tags: ['listings'],
    }),
    validator(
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
    '/listings',
    describeRoute({
      description: 'Create a listing',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_listings', 'write_listings_for_others'] }],
      summary: 'Create a listing',
      tags: ['listings'],
    }),
    validator(
      'json',
      v.partial(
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
              v.description(
                'The amount of money being expressed, as a POSIX-compliant decimal number',
              ),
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
          year: v.pipe(
            v.string(),
            v.description('Supports many formats. Ex: 1979, mid-70s, late 90s'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listings/all',
    describeRoute({
      description: 'All listings including used, handmade, and brand new',
      responses: { default: { description: 'Unexpected error' } },
      summary: 'All listings including used, handmade, and brand new',
      tags: ['listings'],
    }),
    validator(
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
  .get(
    '/listings/facets/seller_location',
    describeRoute({
      description: 'Individual facets',
      responses: { default: { description: 'Unexpected error' } },
      summary: 'Individual facets',
      tags: ['listings'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listings/:id/negotiation',
    describeRoute({
      description: 'Returns the latest negotiation for the requesting user given a listing id',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_offers'] }],
      summary: 'Returns the latest negotiation for the requesting user given a listing id',
      tags: ['listings'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/listings/:id/offer',
    describeRoute({
      description: 'Make an offer to the seller of a listing',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_offers'] }],
      summary: 'Make an offer to the seller of a listing',
      tags: ['listings'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'json',
      v.object({
        message: v.optional(
          v.pipe(v.string(), v.description('Message to include with counter offer')),
        ),
        price: v.pipe(v.string(), v.description('Offer price')),
        shipping_price: v.optional(
          v.pipe(v.string(), v.description('Shipping price (sellers only)')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listings/:listing_id/bump',
    describeRoute({
      description: 'View available bump tiers and stats for a listing',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_listings'] }],
      summary: 'View available bump tiers and stats for a listing',
      tags: ['listings'],
    }),
    validator('param', v.object({ listing_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/listings/:listing_id/bump/:budget_type',
    describeRoute({
      description: 'Bump a listing',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_listings'] }],
      summary: 'Bump a listing',
      tags: ['listings'],
    }),
    validator('param', v.object({ listing_id: v.string(), budget_type: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/listings/:listing_id/conversations',
    describeRoute({
      description: 'Start a conversation with a seller',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_messages'] }],
      summary: 'Start a conversation with a seller',
      tags: ['listings'],
    }),
    validator('param', v.object({ listing_id: v.string() })),
    validator('json', v.object({ body: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listings/:listing_id/images',
    describeRoute({
      description: 'View the images associated with a particular listing',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_listings'] }],
      summary: 'View the images associated with a particular listing',
      tags: ['listings'],
    }),
    validator('param', v.object({ listing_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/listings/:listing_id/images/:image_id',
    describeRoute({
      description: 'Delete an image from a listing',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_listings'] }],
      summary: 'Delete an image from a listing',
      tags: ['listings'],
    }),
    validator('param', v.object({ listing_id: v.string(), image_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listings/:listing_id/sales',
    describeRoute({
      description: 'See all sales that include a listing.',
      responses: { default: { description: 'Unexpected error' } },
      summary: 'See all sales that include a listing.',
      tags: ['listings'],
    }),
    validator('param', v.object({ listing_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listings/:slug',
    describeRoute({
      description: 'Listing details',
      responses: { default: { description: 'Unexpected error' } },
      summary: 'Listing details',
      tags: ['listings'],
    }),
    validator('param', v.object({ slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/listings/:slug',
    describeRoute({
      description: 'Update a listing',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_listings'] }],
      summary: 'Update a listing',
      tags: ['listings'],
    }),
    validator('param', v.object({ slug: v.string() })),
    validator(
      'json',
      v.partial(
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
              v.description(
                'The amount of money being expressed, as a POSIX-compliant decimal number',
              ),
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
          year: v.pipe(
            v.string(),
            v.description('Supports many formats. Ex: 1979, mid-70s, late 90s'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/listings/:slug',
    describeRoute({
      description: 'Delete a draft listing. Cannot be used on non-drafts.',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_listings'] }],
      summary: 'Delete a draft listing. Cannot be used on non-drafts.',
      tags: ['listings'],
    }),
    validator('param', v.object({ slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listings/:slug/edit',
    describeRoute({
      description: 'Edit listing.',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_listings'] }],
      summary: 'Edit listing.',
      tags: ['listings'],
    }),
    validator('param', v.object({ slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/listings/:slug/flag',
    describeRoute({
      description: 'Flag a listing for inappropriate content or fraud',
      responses: { default: { description: 'Unexpected error' } },
      summary: 'Flag a listing for inappropriate content or fraud',
      tags: ['listings'],
    }),
    validator('param', v.object({ slug: v.string() })),
    validator(
      'json',
      v.object({
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'User input description specifying what is flag-worthy about this listing',
            ),
          ),
        ),
        reason: v.pipe(
          v.string(),
          v.description(
            "Valid reasons: 'Sexuality/nudity', 'Hateful or inappropriate speech', 'Item not as described or potential fraud', 'Trademark infringement', 'Other'",
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listings/:slug/reviews',
    describeRoute({
      description: 'View reviews of a listing',
      responses: { default: { description: 'Unexpected error' } },
      summary: 'View reviews of a listing',
      tags: ['listings'],
    }),
    validator('param', v.object({ slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/listings/:slug/reviews',
    describeRoute({
      description: 'Create a review for a listing',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_reviews'] }],
      summary: 'Create a review for a listing',
      tags: ['listings'],
    }),
    validator('param', v.object({ slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listings/:slug/similar_listings',
    describeRoute({
      description: 'Listing details',
      responses: { default: { description: 'Unexpected error' } },
      summary: 'Listing details',
      tags: ['listings'],
    }),
    validator('param', v.object({ slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
