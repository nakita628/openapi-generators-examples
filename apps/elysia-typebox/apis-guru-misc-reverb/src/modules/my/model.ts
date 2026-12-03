import { t, type UnwrapSchema } from 'elysia'

export const MyModel = {
  putMyAccountBody: t.Object({
    currency: t.Optional(t.String({ description: 'The currency preference for the account' })),
    first_name: t.Optional(t.String({ description: 'The first name of the account holder' })),
    last_name: t.Optional(t.String({ description: 'The last name of the account holder' })),
    locale_code: t.Optional(t.String({ description: 'The locale code for the account' })),
    shipping_region_code: t.Optional(
      t.String({ description: 'The shipping region preference for the account' }),
    ),
    third_party_ad_data_consent: t.Optional(
      t.Boolean({ description: 'The privacy setting preference for the account' }),
    ),
  }),
  putMyAddressesByAddress_idParams: t.Object({ address_id: t.String() }),
  deleteMyAddressesByAddress_idParams: t.Object({ address_id: t.String() }),
  getMyConversationsQuery: t.Object({
    search: t.Optional(t.String()),
    unread_only: t.Optional(t.Boolean()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 24 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  postMyConversationsBody: t.Object({
    body: t.String({ description: 'The body of the message' }),
    cloudinary_photos: t.Optional(
      t.Array(t.String(), {
        description: 'An array of cloudinary data hashes (Reverb internal use only).',
      }),
    ),
    listing_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The id of the listing being discussed',
      }),
    ),
    recipient_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The id of the user you are trying to contact',
      }),
    ),
    recipient_uuid: t.Optional(
      t.String({ description: 'The uuid of the user you are trying to contact' }),
    ),
    shop_id: t.Optional(t.String({ description: 'The id of the shop you are trying to contact' })),
  }),
  postMyConversationsByConversation_idMessagesParams: t.Object({ conversation_id: t.String() }),
  postMyConversationsByConversation_idMessagesBody: t.Object({ body: t.String() }),
  getMyConversationsByConversation_idParams: t.Object({ conversation_id: t.String() }),
  putMyConversationsByConversation_idParams: t.Object({ conversation_id: t.String() }),
  putMyConversationsByConversation_idBody: t.Object({
    read: t.Optional(t.Boolean({ description: 'Should the conversation be marked as read' })),
  }),
  postMyCurated_setProductByProduct_idParams: t.Object({ product_id: t.String() }),
  deleteMyCurated_setProductByProduct_idParams: t.Object({ product_id: t.String() }),
  postMyFollowsArticlesBody: t.Object({ category_uuids: t.String() }),
  getMyFollowsBrandsBySlugParams: t.Object({ slug: t.String() }),
  postMyFollowsBrandsBySlugParams: t.Object({ slug: t.String() }),
  deleteMyFollowsBrandsBySlugParams: t.Object({ slug: t.String() }),
  getMyFollowsCategoriesByIdentifierBySubcategoryParams: t.Object({
    identifier: t.String(),
    subcategory: t.String(),
  }),
  postMyFollowsCategoriesByIdentifierBySubcategoryParams: t.Object({
    identifier: t.String(),
    subcategory: t.String(),
  }),
  deleteMyFollowsCategoriesByIdentifierBySubcategoryParams: t.Object({
    identifier: t.String(),
    subcategory: t.String(),
  }),
  getMyFollowsCategoriesByIdentifierParams: t.Object({ identifier: t.String() }),
  postMyFollowsCategoriesByIdentifierParams: t.Object({ identifier: t.String() }),
  deleteMyFollowsCategoriesByIdentifierParams: t.Object({ identifier: t.String() }),
  getMyFollowsCollectionsBySlugParams: t.Object({ slug: t.String() }),
  postMyFollowsCollectionsBySlugParams: t.Object({ slug: t.String() }),
  deleteMyFollowsCollectionsBySlugParams: t.Object({ slug: t.String() }),
  getMyFollowsHandpickedBySlugParams: t.Object({ slug: t.String() }),
  postMyFollowsHandpickedBySlugParams: t.Object({ slug: t.String() }),
  deleteMyFollowsHandpickedBySlugParams: t.Object({ slug: t.String() }),
  postMyFollowsSearchBody: t.Object({
    accepts_gift_cards: t.Optional(
      t.Boolean({ description: 'If true, include only items that accept gift cards' }),
    ),
    accepts_payment_plans: t.Optional(
      t.Boolean({
        description: 'If true, only show items that can be purchased with a payment plan',
      }),
    ),
    auction_price_max: t.Optional(
      t.Number({ format: 'float', description: 'Maximum current auction price' }),
    ),
    category: t.Optional(t.String({ description: 'Category slug from /api/categories' })),
    conditions: t.Optional(
      t.UnionEnum(
        [
          'all',
          'new',
          'b-stock',
          'used',
          'non-functioning',
          'all-but-new',
          'poor',
          'fair',
          'good',
          'very-good',
          'excellent',
          'mint',
        ],
        {
          description:
            'Condition: all,new,b-stock,used,non-functioning,all-but-new,poor,fair,good,very-good,excellent,mint',
          default: undefined,
        },
      ),
    ),
    currency: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The currency to be used for the price filters', default: undefined },
      ),
    ),
    decade: t.Optional(t.String({ description: 'Decade: e.g. 1970s, early 70s' })),
    exclude_auctions: t.Optional(t.Boolean({ description: 'If true, exclude auctions' })),
    finish: t.Optional(t.String({ description: 'Visual finish of the item, common for guitars' })),
    handmade: t.Optional(t.Boolean({ description: 'Handmade items only' })),
    item_city: t.Optional(t.String({ description: 'City where item is located' })),
    item_country: t.Optional(
      t.String({ description: 'DEPRECATED - Country code where item is located' }),
    ),
    item_region: t.Optional(t.String({ description: 'Country code where item is located' })),
    item_state: t.Optional(t.String({ description: 'State or region code where item is located' })),
    listing_type: t.Optional(
      t.UnionEnum(['auctions', 'offers'], {
        description: 'Type of listing: auctions,offers',
        default: undefined,
      }),
    ),
    local_pickup: t.Optional(t.Boolean({ description: 'Only items that offer local pickup' })),
    make: t.Optional(
      t.Array(t.String(), {
        description: 'Make(s)/brand of item (e.g. Fender). Can take a single value or an array.',
      }),
    ),
    model: t.Optional(t.String({ description: 'Model of item (e.g. Stratocaster)' })),
    must_not: t.Optional(
      t.String({ description: 'Search term negation. If you want to exclude a term, add it here' }),
    ),
    not_ids: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), {
        description: 'Listing ID negation. If you want to exclude a listing, add it here.',
      }),
    ),
    preferred_seller: t.Optional(
      t.Boolean({ description: 'If true, include only items by Reverb Preferred Sellers' }),
    ),
    price_max: t.Optional(
      t.Number({ format: 'float', description: 'Maximum price of search results (USD)' }),
    ),
    price_min: t.Optional(
      t.Number({ format: 'float', description: 'Minimum price of search results (USD)' }),
    ),
    product_type: t.Optional(t.String({ description: 'Product type slug from /api/categories' })),
    query: t.Optional(t.String({ description: 'Search query.' })),
    ships_to: t.Optional(
      t.String({ description: 'Limit search to items that ship to this country code' }),
    ),
    shop: t.Optional(t.String({ description: 'Slug of shop to search' })),
    shop_id: t.Optional(t.String({ description: 'ID of shop to search' })),
    watchers_count_min: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Minimum number of watchers (used to find popular items)',
      }),
    ),
    year_max: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Maximum year of manufacture' }),
    ),
    year_min: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Minumum year of manufacture' }),
    ),
  }),
  getMyFollowsShopsBySlugParams: t.Object({ slug: t.String() }),
  postMyFollowsShopsBySlugParams: t.Object({ slug: t.String() }),
  deleteMyFollowsShopsBySlugParams: t.Object({ slug: t.String() }),
  deleteMyFollowsByFollow_idParams: t.Object({ follow_id: t.String() }),
  postMyFollowsByFollow_idAlertParams: t.Object({ follow_id: t.String() }),
  deleteMyFollowsByFollow_idAlertParams: t.Object({ follow_id: t.String() }),
  getMyListingsQuery: t.Object({
    query: t.Optional(t.String()),
    auction_price_max: t.Optional(t.Number({ format: 'float' })),
    category: t.Optional(t.String()),
    product_type: t.Optional(t.String()),
    conditions: t.Optional(t.Array(t.String())),
    decade: t.Optional(t.String()),
    finish: t.Optional(t.String()),
    handmade: t.Optional(t.Boolean()),
    item_city: t.Optional(t.String()),
    item_country: t.Optional(t.String()),
    item_region: t.Optional(t.String()),
    item_state: t.Optional(t.String()),
    make: t.Optional(t.Array(t.String())),
    model: t.Optional(t.String()),
    must_not: t.Optional(t.String()),
    price_max: t.Optional(t.Number({ format: 'float' })),
    price_min: t.Optional(t.Number({ format: 'float' })),
    currency: t.Optional(t.String()),
    year_max: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    year_min: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    accepts_gift_cards: t.Optional(t.Boolean()),
    preferred_seller: t.Optional(t.Boolean()),
    shop: t.Optional(t.String()),
    shop_id: t.Optional(t.String()),
    listing_type: t.Optional(t.String()),
    ships_to: t.Optional(t.String()),
    exclude_auctions: t.Optional(t.Boolean()),
    accepts_payment_plans: t.Optional(t.Boolean()),
    watchers_count_min: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    not_ids: t.Optional(t.Array(t.String())),
    local_pickup: t.Optional(t.Boolean()),
    state: t.Optional(t.String({ default: 'live' })),
    sku: t.Optional(t.String()),
  }),
  getMyListingsDraftsQuery: t.Object({
    query: t.Optional(t.String()),
    auction_price_max: t.Optional(t.Number({ format: 'float' })),
    category: t.Optional(t.String()),
    product_type: t.Optional(t.String()),
    conditions: t.Optional(t.Array(t.String())),
    decade: t.Optional(t.String()),
    finish: t.Optional(t.String()),
    handmade: t.Optional(t.Boolean()),
    item_city: t.Optional(t.String()),
    item_country: t.Optional(t.String()),
    item_region: t.Optional(t.String()),
    item_state: t.Optional(t.String()),
    make: t.Optional(t.Array(t.String())),
    model: t.Optional(t.String()),
    must_not: t.Optional(t.String()),
    price_max: t.Optional(t.Number({ format: 'float' })),
    price_min: t.Optional(t.Number({ format: 'float' })),
    currency: t.Optional(t.String()),
    year_max: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    year_min: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    accepts_gift_cards: t.Optional(t.Boolean()),
    preferred_seller: t.Optional(t.Boolean()),
    shop: t.Optional(t.String()),
    shop_id: t.Optional(t.String()),
    listing_type: t.Optional(t.String()),
    ships_to: t.Optional(t.String()),
    exclude_auctions: t.Optional(t.Boolean()),
    accepts_payment_plans: t.Optional(t.Boolean()),
    watchers_count_min: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    not_ids: t.Optional(t.Array(t.String())),
    local_pickup: t.Optional(t.Boolean()),
  }),
  getMyListingsNegotiationsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 24 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  putMyListingsBySlugStateEndParams: t.Object({ slug: t.String() }),
  putMyListingsBySlugStateEndBody: t.Object({
    reason: t.UnionEnum(['not_sold', 'reverb_sale'], {
      description:
        'The reason this listing is being ended. Valid reasons: ["not_sold", "reverb_sale"].',
      default: undefined,
    }),
  }),
  getMyNegotiationsBuyingQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 24 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getMyNegotiationsByIdParams: t.Object({ id: t.String() }),
  postMyNegotiationsByIdAcceptParams: t.Object({ id: t.String() }),
  postMyNegotiationsByIdAcceptBody: t.Object({
    message: t.Optional(t.String({ description: 'Message to include with accepted offer' })),
  }),
  postMyNegotiationsByIdCounterParams: t.Object({ id: t.String() }),
  postMyNegotiationsByIdCounterBody: t.Object({
    country_code: t.Optional(t.String()),
    layaway_terms_slug: t.Optional(t.String()),
    message: t.Optional(t.String({ description: 'Message to include with counter offer' })),
    offer_items: t.Optional(
      t.Array(t.Object({ listing_id: t.String(), price: t.String(), shipping_price: t.String() })),
    ),
    price: t.Optional(
      t.Object({
        amount: t.String({
          description: 'The amount of money being expressed, as a POSIX-compliant decimal number',
        }),
        currency: t.UnionEnum(['USD', 'CAD', 'EUR', 'GBP', 'AUD', 'JPY', 'NZD', 'MXN'], {
          description: 'The currency the money will be expressed in',
          default: undefined,
        }),
      }),
    ),
    quantity: t.Optional(t.String()),
    recipient_id: t.Optional(
      t.String({
        description:
          'ID of the recipient of the offer. Required if you are the seller pushing an offer to a buyer.',
      }),
    ),
    region_code: t.Optional(t.String()),
    shipping_price: t.Optional(
      t.Object(
        {
          amount: t.String({
            description: 'The amount of money being expressed, as a POSIX-compliant decimal number',
          }),
          currency: t.UnionEnum(['USD', 'CAD', 'EUR', 'GBP', 'AUD', 'JPY', 'NZD', 'MXN'], {
            description: 'The currency the money will be expressed in',
            default: undefined,
          }),
        },
        { description: 'Shipping price (sellers only)' },
      ),
    ),
  }),
  postMyNegotiationsByIdDeclineParams: t.Object({ id: t.String() }),
  getMyOrdersBuyingBy_uuidByUuidParams: t.Object({ uuid: t.String() }),
  getMyOrdersBuyingByIdParams: t.Object({ id: t.String() }),
  postMyOrdersBuyingByIdMark_receivedParams: t.Object({ id: t.String() }),
  getMyOrdersSellingBuyer_historyByBuyer_idParams: t.Object({ buyer_id: t.String() }),
  getMyOrdersSellingBy_uuidByUuidParams: t.Object({ uuid: t.String() }),
  getMyOrdersSellingByOrder_idParams: t.Object({ order_id: t.String() }),
  postMyOrdersSellingByOrder_idMark_picked_upParams: t.Object({ order_id: t.String() }),
  postMyOrdersSellingByOrder_idMark_picked_upBody: t.Object({
    date: t.Optional(t.String({ description: 'Date the item was picked up.' })),
  }),
  postMyOrdersSellingByOrder_idShipParams: t.Object({ order_id: t.String() }),
  postMyOrdersSellingByOrder_idShipBody: t.Object({
    provider: t.String({
      description:
        'Shipping provider: One of UPS, USPS, FedEx, DHL Deutschland, DHLExpress, DHLGlobalMail, DHL, Canada Post, CanPar, Royal Mail, PostNL, Australia Post, EMS, La Poste - Colissimo, China Post, GLS, Parcelforce, Purolator, Interlogistica, Correos España, Ukraine Post, DPD Germany, DPD UK, DPD France, Hermes, TNT, Other',
    }),
    send_notification: t.Boolean({
      description: 'Should we send an email notification to the buyer',
    }),
    tracking_number: t.String({ description: 'Tracking number provided by the shipping provider' }),
  }),
  postMyOrdersSellingByOrder_idRefund_requestsParams: t.Object({ order_id: t.String() }),
  getMyPaymentsSellingQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 24 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    created_start_date: t.Optional(t.String()),
    created_end_date: t.Optional(t.String()),
    updated_start_date: t.Optional(t.String()),
    updated_end_date: t.Optional(t.String()),
    order_id: t.Optional(t.String()),
  }),
  getMyPaymentsSellingByIdParams: t.Object({ id: t.String() }),
  getMyPayoutsByIdLine_itemsParams: t.Object({ id: t.String() }),
  putMyRefund_requestsSellingByIdParams: t.Object({ id: t.String() }),
  putMyWishlistByIdParams: t.Object({ id: t.String() }),
  deleteMyWishlistByIdParams: t.Object({ id: t.String() }),
} as const

export type MyModel = { [k in keyof typeof MyModel]: UnwrapSchema<(typeof MyModel)[k]> }
