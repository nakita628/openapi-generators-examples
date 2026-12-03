import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
      toStandardSchemaV1(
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
      toStandardSchemaV1(
        Type.Object({
          categories: Type.Optional(
            Type.Array(
              Type.Object({
                uuid: Type.Optional(
                  Type.String({ description: 'UUID of the category for this listing.' }),
                ),
              }),
            ),
          ),
          condition: Type.Optional(
            Type.Object(
              {
                uuid: Type.Union(
                  [
                    Type.Literal('fbf35668-96a0-4baa-bcde-ab18d6b1b329'),
                    Type.Literal('6a9dfcad-600b-46c8-9e08-ce6e5057921e'),
                    Type.Literal('98777886-76d0-44c8-865e-bb40e669e934'),
                    Type.Literal('f7a3f48c-972a-44c6-b01a-0cd27488d3f6'),
                    Type.Literal('ae4d9114-1bd7-4ec5-a4ba-6653af5ac84d'),
                    Type.Literal('df268ad1-c462-4ba6-b6db-e007e23922ea'),
                    Type.Literal('ac5b9c1e-dc78-466d-b0b3-7cf712967a48'),
                    Type.Literal('6db7df88-293b-4017-a1c1-cdb5e599fa1a'),
                    Type.Literal('9225283f-60c2-4413-ad18-1f5eba7a856f'),
                    Type.Literal('7c3f45de-2ae0-4c81-8400-fdb6b1d74890'),
                  ],
                  { description: 'Condition UUID' },
                ),
              },
              { description: 'Condition' },
            ),
          ),
          description: Type.Optional(
            Type.String({
              description: 'Product description. Please keep formatting to a minimum.',
            }),
          ),
          exclusive_channel: Type.Optional(
            Type.Union(
              [Type.Literal('seller_site'), Type.Literal('reverb'), Type.Literal('none')],
              {
                description:
                  "Currently for users of seller sites only, this allows you to have a listing available only to your seller site by setting this to 'seller_site'",
              },
            ),
          ),
          finish: Type.Optional(Type.String({ description: "Finish, e.g. 'Sunburst'" })),
          has_inventory: Type.Optional(
            Type.Boolean({ description: 'Set true if selling more than one' }),
          ),
          inventory: Type.Optional(
            Type.Integer({
              description:
                'Number of items available for sale. Reverb will increment and decrement automatically.',
            }),
          ),
          location: Type.Optional(
            Type.Object({
              country_code: Type.Optional(Type.String({ description: 'Ex: US' })),
              locality: Type.Optional(Type.String({ description: 'Ex: Chicago' })),
              region: Type.Optional(Type.String({ description: 'Ex: IL' })),
            }),
          ),
          make: Type.Optional(Type.String({ description: 'ex: Fender, Gibson' })),
          model: Type.Optional(Type.String({ description: 'ex: Stratocaster, SG' })),
          multi_item: Type.Optional(
            Type.Boolean({
              description: 'Specifies if the listing is a bundle of multiple individual items',
            }),
          ),
          offers_enabled: Type.Optional(
            Type.Boolean({
              description: 'Whether the listing accepts negotiated offers (default: true)',
            }),
          ),
          origin_country_code: Type.Optional(
            Type.String({ description: 'Country of origin/manufacture, ISO code (e.g: US)' }),
          ),
          photos: Type.Optional(
            Type.Array(Type.String(), {
              description: "An array of image URLs. Ex: ['http://my.site.com/image.jpg']",
            }),
          ),
          preorder_info: Type.Optional(
            Type.Object(
              {
                lead_time: Type.Optional(
                  Type.Integer({
                    description:
                      'The amount of time before the item will be ready to ship. When lead_time is submitted it is converted into days and added to the current date to produce `estimated_ship_date` in the response body of the request.',
                  }),
                ),
                lead_time_unit: Type.Union([Type.Literal('days'), Type.Literal('weeks')], {
                  description: 'The unit of time which lead_time is measured in',
                }),
                ship_date: Type.Optional(
                  Type.String({
                    description:
                      'The date the item will be available to ship. In the response body of the request, `estimated_ship_date`, will be the same as ship_date. Date must be ISO8601 format - e.g: 2015-04-09T10:52:23-00:00.',
                  }),
                ),
              },
              {
                description:
                  'Create or update a preorder listing. Requires opt-in. Please contact sales@reverb.com if you would like to activate this feature.',
              },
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
          prop_65_warning: Type.Optional(
            Type.String({
              description:
                "If your listing contains chemicals that are required to be reported under California Prop 65, please provide your warning statement. We will add the required 'Warning' label and link to California's information page, so you only need to provide the body of the warning. For more information, see https://www.p65warnings.ca.gov/new-proposition-65-warnings",
            }),
          ),
          publish: Type.Optional(Type.Boolean({ description: 'Publish your listing if draft' })),
          seller: Type.Optional(Type.Object({ paypal_email: Type.Optional(Type.String()) })),
          seller_cost: Type.Optional(
            Type.String({
              description:
                'Cost of goods in your currency as a POSIX-compliant decimal number (internal use only, not shown to buyers)',
            }),
          ),
          shipping: Type.Optional(
            Type.Object({
              local: Type.Optional(Type.Boolean({ description: 'True if you offer local pickup' })),
              rates: Type.Optional(
                Type.Array(
                  Type.Object({
                    rate: Type.Optional(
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
                    region_code: Type.Optional(
                      Type.String({
                        description:
                          'Country code or subregion/superregion code. Full list of codes at /api/shipping/regions',
                      }),
                    ),
                  }),
                  { description: 'List of shipping rates. Set to null to clear rates.' },
                ),
              ),
            }),
          ),
          shipping_profile_id: Type.Optional(
            Type.String({ description: "id of a shop's shipping profile" }),
          ),
          shipping_profile_name: Type.Optional(
            Type.String({
              description: 'DEPRECATED, please use shipping_profile_id. Name of a shipping profile',
            }),
          ),
          sku: Type.Optional(Type.String({ description: 'Unique identifier for product' })),
          sold_as_is: Type.Optional(
            Type.Boolean({ description: 'This item is sold As-Is and cannot be returned' }),
          ),
          storage_location: Type.Optional(
            Type.String({
              description:
                'Internal note used by sellers to back reference their catalog system when entering a listing',
            }),
          ),
          tax_exempt: Type.Optional(
            Type.Boolean({ description: 'Listing is exempt from taxes / VAT' }),
          ),
          title: Type.Optional(Type.String({ description: 'Title of your listing' })),
          upc: Type.Optional(Type.String({ description: 'Valid UPC code' })),
          upc_does_not_apply: Type.Optional(
            Type.Boolean({
              description:
                'True if a brand new product has no UPC code, ie for a handmade or custom item',
            }),
          ),
          videos: Type.Optional(
            Type.Array(Type.Object({ link: Type.String({ description: 'Valid YouTube url' }) }), {
              description: 'List of YouTube video urls. Note: ONLY ONE ALLOWED',
            }),
          ),
          year: Type.Optional(
            Type.String({ description: 'Supports many formats. Ex: 1979, mid-70s, late 90s' }),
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
      toStandardSchemaV1(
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          message: Type.Optional(
            Type.String({ description: 'Message to include with counter offer' }),
          ),
          price: Type.String({ description: 'Offer price' }),
          shipping_price: Type.Optional(
            Type.String({ description: 'Shipping price (sellers only)' }),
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
    validator('param', toStandardSchemaV1(Type.Object({ listing_id: Type.String() }))),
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
      toStandardSchemaV1(Type.Object({ listing_id: Type.String(), budget_type: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ listing_id: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({ body: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ listing_id: Type.String() }))),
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
      toStandardSchemaV1(Type.Object({ listing_id: Type.String(), image_id: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ listing_id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          categories: Type.Optional(
            Type.Array(
              Type.Object({
                uuid: Type.Optional(
                  Type.String({ description: 'UUID of the category for this listing.' }),
                ),
              }),
            ),
          ),
          condition: Type.Optional(
            Type.Object(
              {
                uuid: Type.Union(
                  [
                    Type.Literal('fbf35668-96a0-4baa-bcde-ab18d6b1b329'),
                    Type.Literal('6a9dfcad-600b-46c8-9e08-ce6e5057921e'),
                    Type.Literal('98777886-76d0-44c8-865e-bb40e669e934'),
                    Type.Literal('f7a3f48c-972a-44c6-b01a-0cd27488d3f6'),
                    Type.Literal('ae4d9114-1bd7-4ec5-a4ba-6653af5ac84d'),
                    Type.Literal('df268ad1-c462-4ba6-b6db-e007e23922ea'),
                    Type.Literal('ac5b9c1e-dc78-466d-b0b3-7cf712967a48'),
                    Type.Literal('6db7df88-293b-4017-a1c1-cdb5e599fa1a'),
                    Type.Literal('9225283f-60c2-4413-ad18-1f5eba7a856f'),
                    Type.Literal('7c3f45de-2ae0-4c81-8400-fdb6b1d74890'),
                  ],
                  { description: 'Condition UUID' },
                ),
              },
              { description: 'Condition' },
            ),
          ),
          description: Type.Optional(
            Type.String({
              description: 'Product description. Please keep formatting to a minimum.',
            }),
          ),
          exclusive_channel: Type.Optional(
            Type.Union(
              [Type.Literal('seller_site'), Type.Literal('reverb'), Type.Literal('none')],
              {
                description:
                  "Currently for users of seller sites only, this allows you to have a listing available only to your seller site by setting this to 'seller_site'",
              },
            ),
          ),
          finish: Type.Optional(Type.String({ description: "Finish, e.g. 'Sunburst'" })),
          has_inventory: Type.Optional(
            Type.Boolean({ description: 'Set true if selling more than one' }),
          ),
          inventory: Type.Optional(
            Type.Integer({
              description:
                'Number of items available for sale. Reverb will increment and decrement automatically.',
            }),
          ),
          location: Type.Optional(
            Type.Object({
              country_code: Type.Optional(Type.String({ description: 'Ex: US' })),
              locality: Type.Optional(Type.String({ description: 'Ex: Chicago' })),
              region: Type.Optional(Type.String({ description: 'Ex: IL' })),
            }),
          ),
          make: Type.Optional(Type.String({ description: 'ex: Fender, Gibson' })),
          model: Type.Optional(Type.String({ description: 'ex: Stratocaster, SG' })),
          multi_item: Type.Optional(
            Type.Boolean({
              description: 'Specifies if the listing is a bundle of multiple individual items',
            }),
          ),
          offers_enabled: Type.Optional(
            Type.Boolean({
              description: 'Whether the listing accepts negotiated offers (default: true)',
            }),
          ),
          origin_country_code: Type.Optional(
            Type.String({ description: 'Country of origin/manufacture, ISO code (e.g: US)' }),
          ),
          photos: Type.Optional(
            Type.Array(Type.String(), {
              description: "An array of image URLs. Ex: ['http://my.site.com/image.jpg']",
            }),
          ),
          preorder_info: Type.Optional(
            Type.Object(
              {
                lead_time: Type.Optional(
                  Type.Integer({
                    description:
                      'The amount of time before the item will be ready to ship. When lead_time is submitted it is converted into days and added to the current date to produce `estimated_ship_date` in the response body of the request.',
                  }),
                ),
                lead_time_unit: Type.Union([Type.Literal('days'), Type.Literal('weeks')], {
                  description: 'The unit of time which lead_time is measured in',
                }),
                ship_date: Type.Optional(
                  Type.String({
                    description:
                      'The date the item will be available to ship. In the response body of the request, `estimated_ship_date`, will be the same as ship_date. Date must be ISO8601 format - e.g: 2015-04-09T10:52:23-00:00.',
                  }),
                ),
              },
              {
                description:
                  'Create or update a preorder listing. Requires opt-in. Please contact sales@reverb.com if you would like to activate this feature.',
              },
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
          prop_65_warning: Type.Optional(
            Type.String({
              description:
                "If your listing contains chemicals that are required to be reported under California Prop 65, please provide your warning statement. We will add the required 'Warning' label and link to California's information page, so you only need to provide the body of the warning. For more information, see https://www.p65warnings.ca.gov/new-proposition-65-warnings",
            }),
          ),
          publish: Type.Optional(Type.Boolean({ description: 'Publish your listing if draft' })),
          seller: Type.Optional(Type.Object({ paypal_email: Type.Optional(Type.String()) })),
          seller_cost: Type.Optional(
            Type.String({
              description:
                'Cost of goods in your currency as a POSIX-compliant decimal number (internal use only, not shown to buyers)',
            }),
          ),
          shipping: Type.Optional(
            Type.Object({
              local: Type.Optional(Type.Boolean({ description: 'True if you offer local pickup' })),
              rates: Type.Optional(
                Type.Array(
                  Type.Object({
                    rate: Type.Optional(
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
                    region_code: Type.Optional(
                      Type.String({
                        description:
                          'Country code or subregion/superregion code. Full list of codes at /api/shipping/regions',
                      }),
                    ),
                  }),
                  { description: 'List of shipping rates. Set to null to clear rates.' },
                ),
              ),
            }),
          ),
          shipping_profile_id: Type.Optional(
            Type.String({ description: "id of a shop's shipping profile" }),
          ),
          shipping_profile_name: Type.Optional(
            Type.String({
              description: 'DEPRECATED, please use shipping_profile_id. Name of a shipping profile',
            }),
          ),
          sku: Type.Optional(Type.String({ description: 'Unique identifier for product' })),
          sold_as_is: Type.Optional(
            Type.Boolean({ description: 'This item is sold As-Is and cannot be returned' }),
          ),
          storage_location: Type.Optional(
            Type.String({
              description:
                'Internal note used by sellers to back reference their catalog system when entering a listing',
            }),
          ),
          tax_exempt: Type.Optional(
            Type.Boolean({ description: 'Listing is exempt from taxes / VAT' }),
          ),
          title: Type.Optional(Type.String({ description: 'Title of your listing' })),
          upc: Type.Optional(Type.String({ description: 'Valid UPC code' })),
          upc_does_not_apply: Type.Optional(
            Type.Boolean({
              description:
                'True if a brand new product has no UPC code, ie for a handmade or custom item',
            }),
          ),
          videos: Type.Optional(
            Type.Array(Type.Object({ link: Type.String({ description: 'Valid YouTube url' }) }), {
              description: 'List of YouTube video urls. Note: ONLY ONE ALLOWED',
            }),
          ),
          year: Type.Optional(
            Type.String({ description: 'Supports many formats. Ex: 1979, mid-70s, late 90s' }),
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
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(
            Type.String({
              description:
                'User input description specifying what is flag-worthy about this listing',
            }),
          ),
          reason: Type.String({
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
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
