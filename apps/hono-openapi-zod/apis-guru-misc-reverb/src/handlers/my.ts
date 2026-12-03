import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
      z.object({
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
    validator('param', z.object({ address_id: z.string() })),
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
    validator('param', z.object({ address_id: z.string() })),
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
      z.object({
        search: z.string().exactOptional(),
        unread_only: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(24)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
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
      z.object({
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
    validator('param', z.object({ conversation_id: z.string() })),
    validator('json', z.object({ body: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'json',
      z.object({
        read: z
          .boolean()
          .meta({ description: 'Should the conversation be marked as read' })
          .exactOptional(),
      }),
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
    validator('param', z.object({ product_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/curated_set/product/:product_id',
    describeRoute({ responses: { default: { description: 'Unexpected error' } }, tags: ['my'] }),
    validator('param', z.object({ product_id: z.string() })),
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
    validator('json', z.object({ category_uuids: z.string() })),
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
    validator('param', z.object({ slug: z.string() })),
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
    validator('param', z.object({ slug: z.string() })),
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
    validator('param', z.object({ slug: z.string() })),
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
    validator('param', z.object({ category: z.string(), subcategory: z.string() })),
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
    validator('param', z.object({ category: z.string(), subcategory: z.string() })),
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
    validator('param', z.object({ category: z.string(), subcategory: z.string() })),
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
    validator('param', z.object({ identifier: z.string() })),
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
    validator('param', z.object({ identifier: z.string() })),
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
    validator('param', z.object({ identifier: z.string() })),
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
    validator('param', z.object({ uuid: z.string() })),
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
    validator('param', z.object({ slug: z.string() })),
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
    validator('param', z.object({ slug: z.string() })),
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
    validator('param', z.object({ slug: z.string() })),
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
    validator('param', z.object({ slug: z.string() })),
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
    validator('param', z.object({ slug: z.string() })),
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
    validator('param', z.object({ slug: z.string() })),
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
      z.object({
        accepts_gift_cards: z
          .boolean()
          .meta({ description: 'If true, include only items that accept gift cards' })
          .exactOptional(),
        accepts_payment_plans: z
          .boolean()
          .meta({
            description: 'If true, only show items that can be purchased with a payment plan',
          })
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
            description:
              'Make(s)/brand of item (e.g. Fender). Can take a single value or an array.',
          })
          .exactOptional(),
        model: z
          .string()
          .meta({ description: 'Model of item (e.g. Stratocaster)' })
          .exactOptional(),
        must_not: z
          .string()
          .meta({ description: 'Search term negation. If you want to exclude a term, add it here' })
          .exactOptional(),
        not_ids: z
          .array(z.int())
          .meta({
            description: 'Listing ID negation. If you want to exclude a listing, add it here.',
          })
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
    validator('param', z.object({ slug: z.string() })),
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
    validator('param', z.object({ slug: z.string() })),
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
    validator('param', z.object({ slug: z.string() })),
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
    validator('param', z.object({ follow_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/my/follows/:follow_id/alert',
    describeRoute({ responses: { default: { description: 'Unexpected error' } }, tags: ['my'] }),
    validator('param', z.object({ follow_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/my/follows/:follow_id/alert',
    describeRoute({ responses: { default: { description: 'Unexpected error' } }, tags: ['my'] }),
    validator('param', z.object({ follow_id: z.string() })),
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
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        year_min: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.object({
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        year_min: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(24)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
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
    validator('param', z.object({ slug: z.string() })),
    validator(
      'json',
      z.object({
        reason: z
          .enum(['not_sold', 'reverb_sale'])
          .meta({
            description:
              'The reason this listing is being ended. Valid reasons: ["not_sold", "reverb_sale"].',
          }),
      }),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(24)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'json',
      z.object({
        message: z
          .string()
          .meta({ description: 'Message to include with accepted offer' })
          .exactOptional(),
      }),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'json',
      z.object({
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ uuid: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ buyer_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/my/orders/selling/by_uuid/:uuid',
    describeRoute({ responses: { default: { description: 'Unexpected error' } }, tags: ['my'] }),
    validator('param', z.object({ uuid: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'json',
      z.object({
        date: z.string().meta({ description: 'Date the item was picked up.' }).exactOptional(),
      }),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'json',
      z.object({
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
    validator('param', z.object({ order_id: z.string() })),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(24)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        created_start_date: z.string().exactOptional(),
        created_end_date: z.string().exactOptional(),
        updated_start_date: z.string().exactOptional(),
        updated_end_date: z.string().exactOptional(),
        order_id: z.string().exactOptional(),
      }),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
