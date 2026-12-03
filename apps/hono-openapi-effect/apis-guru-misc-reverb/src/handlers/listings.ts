import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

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
      Schema.toStandardSchemaV1(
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
          model: Schema.optionalKey(
            Schema.String.annotate({ description: 'ex: Stratocaster, SG' }),
          ),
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
            Schema.Boolean.annotate({
              description: 'This item is sold As-Is and cannot be returned',
            }),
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
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'Title of your listing' }),
          ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ listing_id: Schema.String }))),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ listing_id: Schema.String, budget_type: Schema.String }),
      ),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ listing_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({ body: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ listing_id: Schema.String }))),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ listing_id: Schema.String, image_id: Schema.String }),
      ),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ listing_id: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
          model: Schema.optionalKey(
            Schema.String.annotate({ description: 'ex: Stratocaster, SG' }),
          ),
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
            Schema.Boolean.annotate({
              description: 'This item is sold As-Is and cannot be returned',
            }),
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
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'Title of your listing' }),
          ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'User input description specifying what is flag-worthy about this listing',
            }),
          ),
          reason: Schema.String.annotate({
            description:
              "Valid reasons: 'Sexuality/nudity', 'Hateful or inappropriate speech', 'Item not as described or potential fraud', 'Trademark infringement', 'Other'",
          }),
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
