import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const myRouter = t.router({
  getMyAccount: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMyAccount: t.procedure
    .input(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyAddresses: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMyAddresses: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMyAddressesAddressId: t.procedure.input(type({ address_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteMyAddressesAddressId: t.procedure.input(type({ address_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyConversations: t.procedure
    .input(
      type({
        'search?': 'string',
        'unread_only?': 'boolean',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyConversations: t.procedure
    .input(
      type({
        body: type('string').describe('The body of the message'),
        'cloudinary_photos?': type('string[]').describe(
          'An array of cloudinary data hashes (Reverb internal use only).',
        ),
        'listing_id?': type('number.integer').describe('The id of the listing being discussed'),
        'recipient_id?': type('number.integer').describe(
          'The id of the user you are trying to contact',
        ),
        'recipient_uuid?': type('string').describe(
          'The uuid of the user you are trying to contact',
        ),
        'shop_id?': type('string').describe('The id of the shop you are trying to contact'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyConversationsConversationIdMessages: t.procedure
    .input(type({ conversation_id: 'string', body: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyConversationsId: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMyConversationsId: t.procedure
    .input(
      type({
        id: 'string',
        'read?': type('boolean').describe('Should the conversation be marked as read'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyCounts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMyCuratedSetProductProductId: t.procedure
    .input(type({ product_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMyCuratedSetProductProductId: t.procedure
    .input(type({ product_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyFeed: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyFeedCustomize: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyFeedGrid: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyFeedbackReceived: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyFeedbackSent: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyFollows: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyFollowsArticles: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMyFollowsArticles: t.procedure.input(type({ category_uuids: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyFollowsBrandsSlug: t.procedure.input(type({ slug: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMyFollowsBrandsSlug: t.procedure.input(type({ slug: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteMyFollowsBrandsSlug: t.procedure.input(type({ slug: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyFollowsCategoriesCategorySubcategory: t.procedure
    .input(type({ category: 'string', subcategory: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyFollowsCategoriesCategorySubcategory: t.procedure
    .input(type({ category: 'string', subcategory: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMyFollowsCategoriesCategorySubcategory: t.procedure
    .input(type({ category: 'string', subcategory: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyFollowsCategoriesIdentifier: t.procedure.input(type({ identifier: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMyFollowsCategoriesIdentifier: t.procedure
    .input(type({ identifier: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMyFollowsCategoriesIdentifier: t.procedure
    .input(type({ identifier: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyFollowsCategoriesUuid: t.procedure.input(type({ uuid: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyFollowsCollectionsSlug: t.procedure.input(type({ slug: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMyFollowsCollectionsSlug: t.procedure.input(type({ slug: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteMyFollowsCollectionsSlug: t.procedure.input(type({ slug: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyFollowsHandpickedSlug: t.procedure.input(type({ slug: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMyFollowsHandpickedSlug: t.procedure.input(type({ slug: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteMyFollowsHandpickedSlug: t.procedure.input(type({ slug: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyFollowsSearch: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMyFollowsSearch: t.procedure
    .input(
      type({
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
        'ships_to?': type('string').describe(
          'Limit search to items that ship to this country code',
        ),
        'shop?': type('string').describe('Slug of shop to search'),
        'shop_id?': type('string').describe('ID of shop to search'),
        'watchers_count_min?': type('number.integer').describe(
          'Minimum number of watchers (used to find popular items)',
        ),
        'year_max?': type('number.integer').describe('Maximum year of manufacture'),
        'year_min?': type('number.integer').describe('Minumum year of manufacture'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyFollowsShopsSlug: t.procedure.input(type({ slug: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMyFollowsShopsSlug: t.procedure.input(type({ slug: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteMyFollowsShopsSlug: t.procedure.input(type({ slug: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteMyFollowsFollowId: t.procedure.input(type({ follow_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMyFollowsFollowIdAlert: t.procedure.input(type({ follow_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteMyFollowsFollowIdAlert: t.procedure.input(type({ follow_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyListings: t.procedure
    .input(
      type({
        'query?': 'string',
        'auction_price_max?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'category?': 'string',
        'product_type?': 'string',
        'conditions?': 'string[]',
        'decade?': 'string',
        'finish?': 'string',
        'handmade?': 'boolean',
        'item_city?': 'string',
        'item_country?': 'string',
        'item_region?': 'string',
        'item_state?': 'string',
        'make?': 'string[]',
        'model?': 'string',
        'must_not?': 'string',
        'price_max?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'price_min?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'currency?': 'string',
        'year_max?': 'number.integer',
        'year_min?': 'number.integer',
        'accepts_gift_cards?': 'boolean',
        'preferred_seller?': 'boolean',
        'shop?': 'string',
        'shop_id?': 'string',
        'listing_type?': 'string',
        'ships_to?': 'string',
        'exclude_auctions?': 'boolean',
        'accepts_payment_plans?': 'boolean',
        'watchers_count_min?': 'number.integer',
        'not_ids?': 'string[]',
        'local_pickup?': 'boolean',
        'state?': 'string',
        'sku?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyListingsDrafts: t.procedure
    .input(
      type({
        'query?': 'string',
        'auction_price_max?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'category?': 'string',
        'product_type?': 'string',
        'conditions?': 'string[]',
        'decade?': 'string',
        'finish?': 'string',
        'handmade?': 'boolean',
        'item_city?': 'string',
        'item_country?': 'string',
        'item_region?': 'string',
        'item_state?': 'string',
        'make?': 'string[]',
        'model?': 'string',
        'must_not?': 'string',
        'price_max?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'price_min?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'currency?': 'string',
        'year_max?': 'number.integer',
        'year_min?': 'number.integer',
        'accepts_gift_cards?': 'boolean',
        'preferred_seller?': 'boolean',
        'shop?': 'string',
        'shop_id?': 'string',
        'listing_type?': 'string',
        'ships_to?': 'string',
        'exclude_auctions?': 'boolean',
        'accepts_payment_plans?': 'boolean',
        'watchers_count_min?': 'number.integer',
        'not_ids?': 'string[]',
        'local_pickup?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyListingsNegotiations: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMyListingsSlugStateEnd: t.procedure
    .input(
      type({
        slug: 'string',
        reason: type("'not_sold' | 'reverb_sale'").describe(
          'The reason this listing is being ended. Valid reasons: ["not_sold", "reverb_sale"].',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyLists: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyNegotiationsBuying: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyNegotiationsId: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMyNegotiationsIdAccept: t.procedure
    .input(
      type({
        id: 'string',
        'message?': type('string').describe('Message to include with accepted offer'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyNegotiationsIdCounter: t.procedure
    .input(
      type({
        id: 'string',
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyNegotiationsIdDecline: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyOrdersAwaitingFeedback: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyOrdersBuyingAll: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyOrdersBuyingByUuidUuid: t.procedure.input(type({ uuid: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyOrdersBuyingUnpaid: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyOrdersBuyingId: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMyOrdersBuyingIdMarkReceived: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyOrdersSellingAll: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyOrdersSellingAwaitingShipment: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyOrdersSellingBuyerHistoryBuyerId: t.procedure
    .input(type({ buyer_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyOrdersSellingByUuidUuid: t.procedure.input(type({ uuid: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyOrdersSellingUnpaid: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyOrdersSellingId: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMyOrdersSellingIdMarkPickedUp: t.procedure
    .input(type({ id: 'string', 'date?': type('string').describe('Date the item was picked up.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyOrdersSellingIdShip: t.procedure
    .input(
      type({
        id: 'string',
        provider: type('string').describe(
          'Shipping provider: One of UPS, USPS, FedEx, DHL Deutschland, DHLExpress, DHLGlobalMail, DHL, Canada Post, CanPar, Royal Mail, PostNL, Australia Post, EMS, La Poste - Colissimo, China Post, GLS, Parcelforce, Purolator, Interlogistica, Correos España, Ukraine Post, DPD Germany, DPD UK, DPD France, Hermes, TNT, Other',
        ),
        send_notification: type('boolean').describe(
          'Should we send an email notification to the buyer',
        ),
        tracking_number: type('string').describe(
          'Tracking number provided by the shipping provider',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyOrdersSellingOrderIdRefundRequests: t.procedure
    .input(type({ order_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyPaymentsSelling: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'offset?': 'number.integer',
        'created_start_date?': 'string',
        'created_end_date?': 'string',
        'updated_start_date?': 'string',
        'updated_end_date?': 'string',
        'order_id?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyPaymentsSellingId: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyPayouts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyPayoutsIdLineItems: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyRefundRequestsSelling: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMyRefundRequestsSellingId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyViewedListings: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyWishlist: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMyWishlistId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteMyWishlistId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
