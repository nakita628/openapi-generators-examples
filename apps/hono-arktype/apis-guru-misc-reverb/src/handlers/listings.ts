import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const listingsHandler = new Hono()
  .get(
    '/listings',
    sValidator(
      'query',
      type({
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
        'accepts_gift_cards?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/listings',
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listings/all',
    sValidator(
      'query',
      type({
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
        'accepts_gift_cards?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/listings/facets/seller_location', (c) => { throw new Error('Not implemented') })
  .get('/listings/:id/negotiation', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/listings/:id/offer',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type({
        'message?': type('string').describe('Message to include with counter offer'),
        price: type('string').describe('Offer price'),
        'shipping_price?': type('string').describe('Shipping price (sellers only)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/listings/:listing_id/bump', sValidator('param', type({ listing_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/listings/:listing_id/bump/:budget_type',
    sValidator('param', type({ listing_id: 'string', budget_type: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/listings/:listing_id/conversations',
    sValidator('param', type({ listing_id: 'string' })),
    sValidator('json', type({ body: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listings/:listing_id/images',
    sValidator('param', type({ listing_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/listings/:listing_id/images/:image_id',
    sValidator('param', type({ listing_id: 'string', image_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/listings/:listing_id/sales',
    sValidator('param', type({ listing_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/listings/:slug', sValidator('param', type({ slug: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/listings/:slug',
    sValidator('param', type({ slug: 'string' })),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/listings/:slug', sValidator('param', type({ slug: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/listings/:slug/edit', sValidator('param', type({ slug: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/listings/:slug/flag',
    sValidator('param', type({ slug: 'string' })),
    sValidator(
      'json',
      type({
        'description?': type('string').describe(
          'User input description specifying what is flag-worthy about this listing',
        ),
        reason: type('string').describe(
          "Valid reasons: 'Sexuality/nudity', 'Hateful or inappropriate speech', 'Item not as described or potential fraud', 'Trademark infringement', 'Other'",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/listings/:slug/reviews', sValidator('param', type({ slug: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/listings/:slug/reviews', sValidator('param', type({ slug: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/listings/:slug/similar_listings', sValidator('param', type({ slug: 'string' })), (c) => { throw new Error('Not implemented') })
