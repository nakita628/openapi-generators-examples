import { Hono } from 'hono'
import {
  getMyAccountHandler,
  putMyAccountHandler,
  getMyAddressesHandler,
  postMyAddressesHandler,
  putMyAddressesAddressIdHandler,
  deleteMyAddressesAddressIdHandler,
  getMyConversationsHandler,
  postMyConversationsHandler,
  postMyConversationsConversationIdMessagesHandler,
  getMyConversationsIdHandler,
  putMyConversationsIdHandler,
  getMyCountsHandler,
  postMyCuratedSetProductProductIdHandler,
  deleteMyCuratedSetProductProductIdHandler,
  getMyFeedHandler,
  getMyFeedCustomizeHandler,
  getMyFeedGridHandler,
  getMyFeedbackReceivedHandler,
  getMyFeedbackSentHandler,
  getMyFollowsHandler,
  getMyFollowsArticlesHandler,
  postMyFollowsArticlesHandler,
  getMyFollowsBrandsSlugHandler,
  postMyFollowsBrandsSlugHandler,
  deleteMyFollowsBrandsSlugHandler,
  getMyFollowsCategoriesCategorySubcategoryHandler,
  postMyFollowsCategoriesCategorySubcategoryHandler,
  deleteMyFollowsCategoriesCategorySubcategoryHandler,
  getMyFollowsCategoriesIdentifierHandler,
  postMyFollowsCategoriesIdentifierHandler,
  deleteMyFollowsCategoriesIdentifierHandler,
  postMyFollowsCategoriesUuidHandler,
  getMyFollowsCollectionsSlugHandler,
  postMyFollowsCollectionsSlugHandler,
  deleteMyFollowsCollectionsSlugHandler,
  getMyFollowsHandpickedSlugHandler,
  postMyFollowsHandpickedSlugHandler,
  deleteMyFollowsHandpickedSlugHandler,
  getMyFollowsSearchHandler,
  postMyFollowsSearchHandler,
  getMyFollowsShopsSlugHandler,
  postMyFollowsShopsSlugHandler,
  deleteMyFollowsShopsSlugHandler,
  deleteMyFollowsFollowIdHandler,
  postMyFollowsFollowIdAlertHandler,
  deleteMyFollowsFollowIdAlertHandler,
  getMyListingsHandler,
  getMyListingsDraftsHandler,
  getMyListingsNegotiationsHandler,
  putMyListingsSlugStateEndHandler,
  getMyListsHandler,
  getMyNegotiationsBuyingHandler,
  getMyNegotiationsIdHandler,
  postMyNegotiationsIdAcceptHandler,
  postMyNegotiationsIdCounterHandler,
  postMyNegotiationsIdDeclineHandler,
  getMyOrdersAwaitingFeedbackHandler,
  getMyOrdersBuyingAllHandler,
  getMyOrdersBuyingByUuidUuidHandler,
  getMyOrdersBuyingUnpaidHandler,
  getMyOrdersBuyingIdHandler,
  postMyOrdersBuyingIdMarkReceivedHandler,
  getMyOrdersSellingAllHandler,
  getMyOrdersSellingAwaitingShipmentHandler,
  getMyOrdersSellingBuyerHistoryBuyerIdHandler,
  getMyOrdersSellingByUuidUuidHandler,
  getMyOrdersSellingUnpaidHandler,
  getMyOrdersSellingIdHandler,
  postMyOrdersSellingIdMarkPickedUpHandler,
  postMyOrdersSellingIdShipHandler,
  postMyOrdersSellingOrderIdRefundRequestsHandler,
  getMyPaymentsSellingHandler,
  getMyPaymentsSellingIdHandler,
  getMyPayoutsHandler,
  getMyPayoutsIdLineItemsHandler,
  getMyRefundRequestsSellingHandler,
  putMyRefundRequestsSellingIdHandler,
  getMyViewedListingsHandler,
  getMyWishlistHandler,
  putMyWishlistIdHandler,
  deleteMyWishlistIdHandler,
} from '../routes'

export const myHandler = new Hono()
  .get(
    '/my/account',
    getMyAccountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/my/account',
    putMyAccountHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/addresses',
    getMyAddressesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/my/addresses',
    postMyAddressesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/my/addresses/:address_id',
    putMyAddressesAddressIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/my/addresses/:address_id',
    deleteMyAddressesAddressIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/conversations',
    getMyConversationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/my/conversations',
    postMyConversationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/my/conversations/:conversation_id/messages',
    postMyConversationsConversationIdMessagesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/conversations/:id',
    getMyConversationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/my/conversations/:id',
    putMyConversationsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/counts',
    getMyCountsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/my/curated_set/product/:product_id',
    postMyCuratedSetProductProductIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/my/curated_set/product/:product_id',
    deleteMyCuratedSetProductProductIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/feed',
    getMyFeedHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/feed/customize',
    getMyFeedCustomizeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/feed/grid',
    getMyFeedGridHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/feedback/received',
    getMyFeedbackReceivedHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/feedback/sent',
    getMyFeedbackSentHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/follows',
    getMyFollowsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/follows/articles',
    getMyFollowsArticlesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/my/follows/articles',
    postMyFollowsArticlesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/follows/brands/:slug',
    getMyFollowsBrandsSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/my/follows/brands/:slug',
    postMyFollowsBrandsSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/my/follows/brands/:slug',
    deleteMyFollowsBrandsSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/follows/categories/:category/:subcategory',
    getMyFollowsCategoriesCategorySubcategoryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/my/follows/categories/:category/:subcategory',
    postMyFollowsCategoriesCategorySubcategoryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/my/follows/categories/:category/:subcategory',
    deleteMyFollowsCategoriesCategorySubcategoryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/follows/categories/:identifier',
    getMyFollowsCategoriesIdentifierHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/my/follows/categories/:identifier',
    postMyFollowsCategoriesIdentifierHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/my/follows/categories/:identifier',
    deleteMyFollowsCategoriesIdentifierHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/my/follows/categories/:uuid',
    postMyFollowsCategoriesUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/follows/collections/:slug',
    getMyFollowsCollectionsSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/my/follows/collections/:slug',
    postMyFollowsCollectionsSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/my/follows/collections/:slug',
    deleteMyFollowsCollectionsSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/follows/handpicked/:slug',
    getMyFollowsHandpickedSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/my/follows/handpicked/:slug',
    postMyFollowsHandpickedSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/my/follows/handpicked/:slug',
    deleteMyFollowsHandpickedSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/follows/search',
    getMyFollowsSearchHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/my/follows/search',
    postMyFollowsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/follows/shops/:slug',
    getMyFollowsShopsSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/my/follows/shops/:slug',
    postMyFollowsShopsSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/my/follows/shops/:slug',
    deleteMyFollowsShopsSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/my/follows/:follow_id',
    deleteMyFollowsFollowIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/my/follows/:follow_id/alert',
    postMyFollowsFollowIdAlertHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/my/follows/:follow_id/alert',
    deleteMyFollowsFollowIdAlertHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/listings',
    getMyListingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/listings/drafts',
    getMyListingsDraftsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/listings/negotiations',
    getMyListingsNegotiationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/my/listings/:slug/state/end',
    putMyListingsSlugStateEndHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/lists',
    getMyListsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/negotiations/buying',
    getMyNegotiationsBuyingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/negotiations/:id',
    getMyNegotiationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/my/negotiations/:id/accept',
    postMyNegotiationsIdAcceptHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/my/negotiations/:id/counter',
    postMyNegotiationsIdCounterHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/my/negotiations/:id/decline',
    postMyNegotiationsIdDeclineHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/orders/awaiting_feedback',
    getMyOrdersAwaitingFeedbackHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/orders/buying/all',
    getMyOrdersBuyingAllHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/orders/buying/by_uuid/:uuid',
    getMyOrdersBuyingByUuidUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/orders/buying/unpaid',
    getMyOrdersBuyingUnpaidHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/orders/buying/:id',
    getMyOrdersBuyingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/my/orders/buying/:id/mark_received',
    postMyOrdersBuyingIdMarkReceivedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/orders/selling/all',
    getMyOrdersSellingAllHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/orders/selling/awaiting_shipment',
    getMyOrdersSellingAwaitingShipmentHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/orders/selling/buyer_history/:buyer_id',
    getMyOrdersSellingBuyerHistoryBuyerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/orders/selling/by_uuid/:uuid',
    getMyOrdersSellingByUuidUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/orders/selling/unpaid',
    getMyOrdersSellingUnpaidHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/orders/selling/:id',
    getMyOrdersSellingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/my/orders/selling/:id/mark_picked_up',
    postMyOrdersSellingIdMarkPickedUpHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/my/orders/selling/:id/ship',
    postMyOrdersSellingIdShipHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/my/orders/selling/:order_id/refund_requests',
    postMyOrdersSellingOrderIdRefundRequestsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/payments/selling',
    getMyPaymentsSellingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/payments/selling/:id',
    getMyPaymentsSellingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/payouts',
    getMyPayoutsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/payouts/:id/line_items',
    getMyPayoutsIdLineItemsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/refund_requests/selling',
    getMyRefundRequestsSellingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/my/refund_requests/selling/:id',
    putMyRefundRequestsSellingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/viewed_listings',
    getMyViewedListingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/my/wishlist',
    getMyWishlistHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/my/wishlist/:id',
    putMyWishlistIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/my/wishlist/:id',
    deleteMyWishlistIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
