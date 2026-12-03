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
      toStandardSchemaV1(
        Type.Object({
          currency: Type.Optional(
            Type.String({ description: 'The currency preference for the account' }),
          ),
          first_name: Type.Optional(
            Type.String({ description: 'The first name of the account holder' }),
          ),
          last_name: Type.Optional(
            Type.String({ description: 'The last name of the account holder' }),
          ),
          locale_code: Type.Optional(
            Type.String({ description: 'The locale code for the account' }),
          ),
          shipping_region_code: Type.Optional(
            Type.String({ description: 'The shipping region preference for the account' }),
          ),
          third_party_ad_data_consent: Type.Optional(
            Type.Boolean({ description: 'The privacy setting preference for the account' }),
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
    validator('param', toStandardSchemaV1(Type.Object({ address_id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ address_id: Type.String() }))),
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
      toStandardSchemaV1(
        Type.Object({
          search: Type.Optional(Type.String()),
          unread_only: Type.Optional(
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
      toStandardSchemaV1(
        Type.Object({
          body: Type.String({ description: 'The body of the message' }),
          cloudinary_photos: Type.Optional(
            Type.Array(Type.String(), {
              description: 'An array of cloudinary data hashes (Reverb internal use only).',
            }),
          ),
          listing_id: Type.Optional(
            Type.Integer({ description: 'The id of the listing being discussed' }),
          ),
          recipient_id: Type.Optional(
            Type.Integer({ description: 'The id of the user you are trying to contact' }),
          ),
          recipient_uuid: Type.Optional(
            Type.String({ description: 'The uuid of the user you are trying to contact' }),
          ),
          shop_id: Type.Optional(
            Type.String({ description: 'The id of the shop you are trying to contact' }),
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
    validator('param', toStandardSchemaV1(Type.Object({ conversation_id: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({ body: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          read: Type.Optional(
            Type.Boolean({ description: 'Should the conversation be marked as read' }),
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
    validator('param', toStandardSchemaV1(Type.Object({ product_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/curated_set/product/:product_id',
    describeRoute({ responses: { default: { description: 'Unexpected error' } }, tags: ['my'] }),
    validator('param', toStandardSchemaV1(Type.Object({ product_id: Type.String() }))),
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
    validator('json', toStandardSchemaV1(Type.Object({ category_uuids: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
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
      toStandardSchemaV1(Type.Object({ category: Type.String(), subcategory: Type.String() })),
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
      toStandardSchemaV1(Type.Object({ category: Type.String(), subcategory: Type.String() })),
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
      toStandardSchemaV1(Type.Object({ category: Type.String(), subcategory: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ identifier: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ identifier: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ identifier: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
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
      toStandardSchemaV1(
        Type.Object({
          accepts_gift_cards: Type.Optional(
            Type.Boolean({ description: 'If true, include only items that accept gift cards' }),
          ),
          accepts_payment_plans: Type.Optional(
            Type.Boolean({
              description: 'If true, only show items that can be purchased with a payment plan',
            }),
          ),
          auction_price_max: Type.Optional(
            Type.Number({ description: 'Maximum current auction price' }),
          ),
          category: Type.Optional(
            Type.String({ description: 'Category slug from /api/categories' }),
          ),
          conditions: Type.Optional(
            Type.Union(
              [
                Type.Literal('all'),
                Type.Literal('new'),
                Type.Literal('b-stock'),
                Type.Literal('used'),
                Type.Literal('non-functioning'),
                Type.Literal('all-but-new'),
                Type.Literal('poor'),
                Type.Literal('fair'),
                Type.Literal('good'),
                Type.Literal('very-good'),
                Type.Literal('excellent'),
                Type.Literal('mint'),
              ],
              {
                description:
                  'Condition: all,new,b-stock,used,non-functioning,all-but-new,poor,fair,good,very-good,excellent,mint',
              },
            ),
          ),
          currency: Type.Optional(
            Type.Union(
              [
                Type.Literal('USD'),
                Type.Literal('CAD'),
                Type.Literal('EUR'),
                Type.Literal('GBP'),
                Type.Literal('AUD'),
                Type.Literal('JPY'),
                Type.Literal('NZD'),
                Type.Literal('MXN'),
                Type.Literal('DKK'),
                Type.Literal('SEK'),
                Type.Literal('CHF'),
                Type.Literal('ARS'),
                Type.Literal('BRL'),
                Type.Literal('HKD'),
                Type.Literal('NOK'),
                Type.Literal('PHP'),
                Type.Literal('PLN'),
                Type.Literal('RUB'),
              ],
              { description: 'The currency to be used for the price filters' },
            ),
          ),
          decade: Type.Optional(Type.String({ description: 'Decade: e.g. 1970s, early 70s' })),
          exclude_auctions: Type.Optional(
            Type.Boolean({ description: 'If true, exclude auctions' }),
          ),
          finish: Type.Optional(
            Type.String({ description: 'Visual finish of the item, common for guitars' }),
          ),
          handmade: Type.Optional(Type.Boolean({ description: 'Handmade items only' })),
          item_city: Type.Optional(Type.String({ description: 'City where item is located' })),
          item_country: Type.Optional(
            Type.String({ description: 'DEPRECATED - Country code where item is located' }),
          ),
          item_region: Type.Optional(
            Type.String({ description: 'Country code where item is located' }),
          ),
          item_state: Type.Optional(
            Type.String({ description: 'State or region code where item is located' }),
          ),
          listing_type: Type.Optional(
            Type.Union([Type.Literal('auctions'), Type.Literal('offers')], {
              description: 'Type of listing: auctions,offers',
            }),
          ),
          local_pickup: Type.Optional(
            Type.Boolean({ description: 'Only items that offer local pickup' }),
          ),
          make: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Make(s)/brand of item (e.g. Fender). Can take a single value or an array.',
            }),
          ),
          model: Type.Optional(Type.String({ description: 'Model of item (e.g. Stratocaster)' })),
          must_not: Type.Optional(
            Type.String({
              description: 'Search term negation. If you want to exclude a term, add it here',
            }),
          ),
          not_ids: Type.Optional(
            Type.Array(Type.Integer(), {
              description: 'Listing ID negation. If you want to exclude a listing, add it here.',
            }),
          ),
          preferred_seller: Type.Optional(
            Type.Boolean({
              description: 'If true, include only items by Reverb Preferred Sellers',
            }),
          ),
          price_max: Type.Optional(
            Type.Number({ description: 'Maximum price of search results (USD)' }),
          ),
          price_min: Type.Optional(
            Type.Number({ description: 'Minimum price of search results (USD)' }),
          ),
          product_type: Type.Optional(
            Type.String({ description: 'Product type slug from /api/categories' }),
          ),
          query: Type.Optional(Type.String({ description: 'Search query.' })),
          ships_to: Type.Optional(
            Type.String({ description: 'Limit search to items that ship to this country code' }),
          ),
          shop: Type.Optional(Type.String({ description: 'Slug of shop to search' })),
          shop_id: Type.Optional(Type.String({ description: 'ID of shop to search' })),
          watchers_count_min: Type.Optional(
            Type.Integer({
              description: 'Minimum number of watchers (used to find popular items)',
            }),
          ),
          year_max: Type.Optional(Type.Integer({ description: 'Maximum year of manufacture' })),
          year_min: Type.Optional(Type.Integer({ description: 'Minumum year of manufacture' })),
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
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ follow_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/:follow_id/alert',
    describeRoute({ responses: { default: { description: 'Unexpected error' } }, tags: ['my'] }),
    validator('param', toStandardSchemaV1(Type.Object({ follow_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/follows/:follow_id/alert',
    describeRoute({ responses: { default: { description: 'Unexpected error' } }, tags: ['my'] }),
    validator('param', toStandardSchemaV1(Type.Object({ follow_id: Type.String() }))),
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
          state: Type.Optional(Type.String({ default: 'live' })),
          sku: Type.Optional(Type.String()),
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
      toStandardSchemaV1(
        Type.Object({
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
  .put(
    '/my/listings/:slug/state/end',
    describeRoute({
      description: 'End a listing',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_listings'] }],
      summary: 'End a listing',
      tags: ['my'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          reason: Type.Union([Type.Literal('not_sold'), Type.Literal('reverb_sale')], {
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
      toStandardSchemaV1(
        Type.Object({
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
    '/my/negotiations/:id',
    describeRoute({
      description: 'Get offer details',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_offers'] }],
      summary: 'Get offer details',
      tags: ['my'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          message: Type.Optional(
            Type.String({ description: 'Message to include with accepted offer' }),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          country_code: Type.Optional(Type.String()),
          layaway_terms_slug: Type.Optional(Type.String()),
          message: Type.Optional(
            Type.String({ description: 'Message to include with counter offer' }),
          ),
          offer_items: Type.Optional(
            Type.Array(
              Type.Object({
                listing_id: Type.String(),
                price: Type.String(),
                shipping_price: Type.String(),
              }),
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
          quantity: Type.Optional(Type.String()),
          recipient_id: Type.Optional(
            Type.String({
              description:
                'ID of the recipient of the offer. Required if you are the seller pushing an offer to a buyer.',
            }),
          ),
          region_code: Type.Optional(Type.String()),
          shipping_price: Type.Optional(
            Type.Object(
              {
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
              },
              { description: 'Shipping price (sellers only)' },
            ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ buyer_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/orders/selling/by_uuid/:uuid',
    describeRoute({ responses: { default: { description: 'Unexpected error' } }, tags: ['my'] }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          date: Type.Optional(Type.String({ description: 'Date the item was picked up.' })),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          provider: Type.String({
            description:
              'Shipping provider: One of UPS, USPS, FedEx, DHL Deutschland, DHLExpress, DHLGlobalMail, DHL, Canada Post, CanPar, Royal Mail, PostNL, Australia Post, EMS, La Poste - Colissimo, China Post, GLS, Parcelforce, Purolator, Interlogistica, Correos España, Ukraine Post, DPD Germany, DPD UK, DPD France, Hermes, TNT, Other',
          }),
          send_notification: Type.Boolean({
            description: 'Should we send an email notification to the buyer',
          }),
          tracking_number: Type.String({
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
    validator('param', toStandardSchemaV1(Type.Object({ order_id: Type.String() }))),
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
      toStandardSchemaV1(
        Type.Object({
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
          created_start_date: Type.Optional(Type.String()),
          created_end_date: Type.Optional(Type.String()),
          updated_start_date: Type.Optional(Type.String()),
          updated_end_date: Type.Optional(Type.String()),
          order_id: Type.Optional(Type.String()),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
