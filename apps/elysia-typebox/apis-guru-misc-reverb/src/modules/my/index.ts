import { Elysia, t } from 'elysia'
import { MyModel } from './model'

export const my = new Elysia()
  .get('/my/account', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Get account details',
      description: 'Get account details',
      operationId: 'getMyAccount',
      security: [{ oauth2: ['read_profile'] }],
    },
  })
  .put('/my/account', ({ body }) => { throw new Error('Not implemented') }, {
    body: MyModel.putMyAccountBody,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Update account details',
      description: 'Update account details',
      operationId: 'putMyAccount',
      security: [{ oauth2: ['write_profile'] }],
    },
  })
  .get('/my/addresses', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'See all addresses in your address book',
      description: 'See all addresses in your address book',
      operationId: 'getMyAddresses',
      security: [{ oauth2: ['read_profile'] }],
    },
  })
  .post('/my/addresses', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Create a new address in your address book',
      description: 'Create a new address in your address book',
      operationId: 'postMyAddresses',
      security: [{ oauth2: ['write_profile'] }],
    },
  })
  .put('/my/addresses/:address_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MyModel.putMyAddressesByAddress_idParams,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Update an existing address in your address book',
      description: 'Update an existing address in your address book',
      operationId: 'putMyAddressesByAddress_id',
      security: [{ oauth2: ['write_profile'] }],
    },
  })
  .delete('/my/addresses/:address_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MyModel.deleteMyAddressesByAddress_idParams,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Delete an existing address in your address book',
      description: 'Delete an existing address in your address book',
      operationId: 'deleteMyAddressesByAddress_id',
      security: [{ oauth2: ['write_profile'] }],
    },
  })
  .get('/my/conversations', ({ query }) => { throw new Error('Not implemented') }, {
    query: MyModel.getMyConversationsQuery,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Get a list of your conversations',
      description: 'Get a list of your conversations',
      operationId: 'getMyConversations',
      security: [{ oauth2: ['read_messages'] }],
    },
  })
  .post('/my/conversations', ({ body }) => { throw new Error('Not implemented') }, {
    body: MyModel.postMyConversationsBody,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Start a conversation',
      description: 'Start a conversation',
      operationId: 'postMyConversations',
      security: [{ oauth2: ['write_messages'] }],
    },
  })
  .post('/my/conversations/:conversation_id/messages', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MyModel.postMyConversationsByConversation_idMessagesParams,
    body: MyModel.postMyConversationsByConversation_idMessagesBody,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Send a message',
      description: 'Send a message',
      operationId: 'postMyConversationsByConversation_idMessages',
      security: [{ oauth2: ['write_messages'] }],
    },
  })
  .get('/my/conversations/:conversation_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MyModel.getMyConversationsByConversation_idParams,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary:
        'Display conversation details with messages in natural time order (oldest to newest)',
      description:
        'Display conversation details with messages in natural time order (oldest to newest)',
      operationId: 'getMyConversationsByConversation_id',
      security: [{ oauth2: ['read_messages'] }],
    },
  })
  .put('/my/conversations/:conversation_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MyModel.putMyConversationsByConversation_idParams,
    body: MyModel.putMyConversationsByConversation_idBody,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Mark a conversation read/unread',
      description: 'Mark a conversation read/unread',
      operationId: 'putMyConversationsByConversation_id',
      security: [{ oauth2: ['write_messages'] }],
    },
  })
  .get('/my/counts', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Get your actionable status counts',
      description: 'Get your actionable status counts',
      operationId: 'getMyCounts',
      security: [{ oauth2: ['read_profile'] }],
    },
  })
  .post('/my/curated_set/product/:product_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MyModel.postMyCurated_setProductByProduct_idParams,
    response: { default: t.Void() },
    detail: { tags: ['my'], operationId: 'postMyCurated_setProductByProduct_id' },
  })
  .delete('/my/curated_set/product/:product_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MyModel.deleteMyCurated_setProductByProduct_idParams,
    response: { default: t.Void() },
    detail: { tags: ['my'], operationId: 'deleteMyCurated_setProductByProduct_id' },
  })
  .get('/my/feed', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Get listings from your feed',
      description: 'Get listings from your feed',
      operationId: 'getMyFeed',
      security: [{ oauth2: ['read_lists'] }],
    },
  })
  .get('/my/feed/customize', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'get your feed customization options',
      description: 'get your feed customization options',
      operationId: 'getMyFeedCustomize',
      security: [{ oauth2: ['read_lists'] }],
    },
  })
  .get('/my/feed/grid', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'get your feed',
      description: 'get your feed',
      operationId: 'getMyFeedGrid',
      security: [{ oauth2: ['read_lists'] }],
    },
  })
  .get('/my/feedback/received', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'List of received feedback',
      description: 'List of received feedback',
      operationId: 'getMyFeedbackReceived',
      security: [{ oauth2: ['read_feedback'] }],
    },
  })
  .get('/my/feedback/sent', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'List of sent feedback',
      description: 'List of sent feedback',
      operationId: 'getMyFeedbackSent',
      security: [{ oauth2: ['read_feedback'] }],
    },
  })
  .get('/my/follows', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'See what the user is following',
      description: 'See what the user is following',
      operationId: 'getMyFollows',
      security: [{ oauth2: ['read_lists'] }],
    },
  })
  .get('/my/follows/articles', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: "Returns a user's ArticleCategoryFollows",
      description: "Returns a user's ArticleCategoryFollows",
      operationId: 'getMyFollowsArticles',
      security: [{ oauth2: ['read_lists'] }],
    },
  })
  .post('/my/follows/articles', ({ body }) => { throw new Error('Not implemented') }, {
    body: MyModel.postMyFollowsArticlesBody,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: "Set a user's ArticleCategoryFollows",
      description: "Set a user's ArticleCategoryFollows",
      operationId: 'postMyFollowsArticles',
      security: [{ oauth2: ['write_lists'] }],
    },
  })
  .get('/my/follows/brands/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: MyModel.getMyFollowsBrandsBySlugParams,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Follow status for a brand',
      description: 'Follow status for a brand',
      operationId: 'getMyFollowsBrandsBySlug',
      security: [{ oauth2: ['read_lists'] }],
    },
  })
  .post('/my/follows/brands/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: MyModel.postMyFollowsBrandsBySlugParams,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Follow a brand',
      description: 'Follow a brand',
      operationId: 'postMyFollowsBrandsBySlug',
      security: [{ oauth2: ['write_lists'] }],
    },
  })
  .delete('/my/follows/brands/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: MyModel.deleteMyFollowsBrandsBySlugParams,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Unfollow a brand',
      description: 'Unfollow a brand',
      operationId: 'deleteMyFollowsBrandsBySlug',
      security: [{ oauth2: ['write_lists'] }],
    },
  })
  .get('/my/follows/categories/:identifier/:subcategory', ({ params }) => { throw new Error('Not implemented') }, {
    params: MyModel.getMyFollowsCategoriesByIdentifierBySubcategoryParams,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Follow status for a subcategory',
      description: 'Follow status for a subcategory',
      operationId: 'getMyFollowsCategoriesByIdentifierBySubcategory',
      security: [{ oauth2: ['read_lists'] }],
    },
  })
  .post('/my/follows/categories/:identifier/:subcategory', ({ params }) => { throw new Error('Not implemented') }, {
    params: MyModel.postMyFollowsCategoriesByIdentifierBySubcategoryParams,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Follow a subcategory',
      description: 'Follow a subcategory',
      operationId: 'postMyFollowsCategoriesByIdentifierBySubcategory',
      security: [{ oauth2: ['write_lists'] }],
    },
  })
  .delete('/my/follows/categories/:identifier/:subcategory', ({ params }) => { throw new Error('Not implemented') }, {
    params: MyModel.deleteMyFollowsCategoriesByIdentifierBySubcategoryParams,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Unfollow a subcategory',
      description: 'Unfollow a subcategory',
      operationId: 'deleteMyFollowsCategoriesByIdentifierBySubcategory',
      security: [{ oauth2: ['write_lists'] }],
    },
  })
  .get('/my/follows/categories/:identifier', ({ params }) => { throw new Error('Not implemented') }, {
    params: MyModel.getMyFollowsCategoriesByIdentifierParams,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Follow status for a category',
      description: 'Follow status for a category',
      operationId: 'getMyFollowsCategoriesByIdentifier',
      security: [{ oauth2: ['read_lists'] }],
    },
  })
  .post('/my/follows/categories/:identifier', ({ params }) => { throw new Error('Not implemented') }, {
    params: MyModel.postMyFollowsCategoriesByIdentifierParams,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Follow a category',
      description: 'Follow a category',
      operationId: 'postMyFollowsCategoriesByIdentifier',
      security: [{ oauth2: ['write_lists'] }],
    },
  })
  .delete('/my/follows/categories/:identifier', ({ params }) => { throw new Error('Not implemented') }, {
    params: MyModel.deleteMyFollowsCategoriesByIdentifierParams,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Unfollow a category',
      description: 'Unfollow a category',
      operationId: 'deleteMyFollowsCategoriesByIdentifier',
      security: [{ oauth2: ['write_lists'] }],
    },
  })
  .post('/my/follows/categories/:identifier', ({ params }) => { throw new Error('Not implemented') }, {
    params: MyModel.postMyFollowsCategoriesByIdentifierParams,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Follow a category',
      description: 'Follow a category',
      operationId: 'postMyFollowsCategoriesByIdentifier',
      security: [{ oauth2: ['write_lists'] }],
    },
  })
  .get('/my/follows/collections/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: MyModel.getMyFollowsCollectionsBySlugParams,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Follow status for a collection',
      description: 'Follow status for a collection',
      operationId: 'getMyFollowsCollectionsBySlug',
      security: [{ oauth2: ['read_lists'] }],
    },
  })
  .post('/my/follows/collections/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: MyModel.postMyFollowsCollectionsBySlugParams,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Follow a collection',
      description: 'Follow a collection',
      operationId: 'postMyFollowsCollectionsBySlug',
      security: [{ oauth2: ['write_lists'] }],
    },
  })
  .delete('/my/follows/collections/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: MyModel.deleteMyFollowsCollectionsBySlugParams,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Unfollow a collection',
      description: 'Unfollow a collection',
      operationId: 'deleteMyFollowsCollectionsBySlug',
      security: [{ oauth2: ['write_lists'] }],
    },
  })
  .get('/my/follows/handpicked/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: MyModel.getMyFollowsHandpickedBySlugParams,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Follow status for a handpicked collection',
      description: 'Follow status for a handpicked collection',
      operationId: 'getMyFollowsHandpickedBySlug',
      security: [{ oauth2: ['read_lists'] }],
    },
  })
  .post('/my/follows/handpicked/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: MyModel.postMyFollowsHandpickedBySlugParams,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Follow a handpicked collection',
      description: 'Follow a handpicked collection',
      operationId: 'postMyFollowsHandpickedBySlug',
      security: [{ oauth2: ['write_lists'] }],
    },
  })
  .delete('/my/follows/handpicked/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: MyModel.deleteMyFollowsHandpickedBySlugParams,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Unfollow a handpicked collection',
      description: 'Unfollow a handpicked collection',
      operationId: 'deleteMyFollowsHandpickedBySlug',
      security: [{ oauth2: ['write_lists'] }],
    },
  })
  .get('/my/follows/search', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Follow status for a search',
      description: 'Follow status for a search',
      operationId: 'getMyFollowsSearch',
      security: [{ oauth2: ['read_lists'] }],
    },
  })
  .post('/my/follows/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: MyModel.postMyFollowsSearchBody,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Follow a search',
      description: 'Follow a search',
      operationId: 'postMyFollowsSearch',
      security: [{ oauth2: ['write_lists'] }],
    },
  })
  .get('/my/follows/shops/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: MyModel.getMyFollowsShopsBySlugParams,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Follow status for a shop',
      description: 'Follow status for a shop',
      operationId: 'getMyFollowsShopsBySlug',
      security: [{ oauth2: ['read_lists'] }],
    },
  })
  .post('/my/follows/shops/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: MyModel.postMyFollowsShopsBySlugParams,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Follow a shop',
      description: 'Follow a shop',
      operationId: 'postMyFollowsShopsBySlug',
      security: [{ oauth2: ['write_lists'] }],
    },
  })
  .delete('/my/follows/shops/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: MyModel.deleteMyFollowsShopsBySlugParams,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Unfollow a shop',
      description: 'Unfollow a shop',
      operationId: 'deleteMyFollowsShopsBySlug',
      security: [{ oauth2: ['write_lists'] }],
    },
  })
  .delete('/my/follows/:follow_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MyModel.deleteMyFollowsByFollow_idParams,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Delete a follow',
      description: 'Delete a follow',
      operationId: 'deleteMyFollowsByFollow_id',
      security: [{ oauth2: ['write_lists'] }],
    },
  })
  .post('/my/follows/:follow_id/alert', ({ params }) => { throw new Error('Not implemented') }, {
    params: MyModel.postMyFollowsByFollow_idAlertParams,
    response: { default: t.Void() },
    detail: { tags: ['my'], operationId: 'postMyFollowsByFollow_idAlert' },
  })
  .delete('/my/follows/:follow_id/alert', ({ params }) => { throw new Error('Not implemented') }, {
    params: MyModel.deleteMyFollowsByFollow_idAlertParams,
    response: { default: t.Void() },
    detail: { tags: ['my'], operationId: 'deleteMyFollowsByFollow_idAlert' },
  })
  .get('/my/listings', ({ query }) => { throw new Error('Not implemented') }, {
    query: MyModel.getMyListingsQuery,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary:
        'Retrieve a list of live listings for the seller. To search all listings specify state=all',
      description:
        'Retrieve a list of live listings for the seller. To search all listings specify state=all',
      operationId: 'getMyListings',
      security: [{ oauth2: ['read_listings'] }],
    },
  })
  .get('/my/listings/drafts', ({ query }) => { throw new Error('Not implemented') }, {
    query: MyModel.getMyListingsDraftsQuery,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Retrieve a list your draft listings',
      description: 'Retrieve a list your draft listings',
      operationId: 'getMyListingsDrafts',
      security: [{ oauth2: ['read_listings'] }],
    },
  })
  .get('/my/listings/negotiations', ({ query }) => { throw new Error('Not implemented') }, {
    query: MyModel.getMyListingsNegotiationsQuery,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Get a list of active negotiations as a seller',
      description: 'Get a list of active negotiations as a seller',
      operationId: 'getMyListingsNegotiations',
      security: [{ oauth2: ['read_offers'] }],
    },
  })
  .put('/my/listings/:slug/state/end', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MyModel.putMyListingsBySlugStateEndParams,
    body: MyModel.putMyListingsBySlugStateEndBody,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'End a listing',
      description: 'End a listing',
      operationId: 'putMyListingsBySlugStateEnd',
      security: [{ oauth2: ['write_listings'] }],
    },
  })
  .get('/my/lists', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Get a list of your lists (wishlist, watch list, etc)',
      description: 'Get a list of your lists (wishlist, watch list, etc)',
      operationId: 'getMyLists',
      security: [{ oauth2: ['read_lists'] }],
    },
  })
  .get('/my/negotiations/buying', ({ query }) => { throw new Error('Not implemented') }, {
    query: MyModel.getMyNegotiationsBuyingQuery,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Get a list of active negotiations as a buyer',
      description: 'Get a list of active negotiations as a buyer',
      operationId: 'getMyNegotiationsBuying',
      security: [{ oauth2: ['read_offers'] }],
    },
  })
  .get('/my/negotiations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MyModel.getMyNegotiationsByIdParams,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Get offer details',
      description: 'Get offer details',
      operationId: 'getMyNegotiationsById',
      security: [{ oauth2: ['read_offers'] }],
    },
  })
  .post('/my/negotiations/:id/accept', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MyModel.postMyNegotiationsByIdAcceptParams,
    body: MyModel.postMyNegotiationsByIdAcceptBody,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Accept an offer',
      description: 'Accept an offer',
      operationId: 'postMyNegotiationsByIdAccept',
      security: [{ oauth2: ['write_offers'] }],
    },
  })
  .post('/my/negotiations/:id/counter', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MyModel.postMyNegotiationsByIdCounterParams,
    body: MyModel.postMyNegotiationsByIdCounterBody,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Counter an offer',
      description: 'Counter an offer',
      operationId: 'postMyNegotiationsByIdCounter',
      security: [{ oauth2: ['write_offers'] }],
    },
  })
  .post('/my/negotiations/:id/decline', ({ params }) => { throw new Error('Not implemented') }, {
    params: MyModel.postMyNegotiationsByIdDeclineParams,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Decline an offer',
      description: 'Decline an offer',
      operationId: 'postMyNegotiationsByIdDecline',
      security: [{ oauth2: ['write_offers'] }],
    },
  })
  .get('/my/orders/awaiting_feedback', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'List of orders that need feedback',
      description: 'List of orders that need feedback',
      operationId: 'getMyOrdersAwaiting_feedback',
      security: [{ oauth2: ['read_feedback'] }],
    },
  })
  .get('/my/orders/buying/all', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Returns all orders, newest first.',
      description: 'Returns all orders, newest first.',
      operationId: 'getMyOrdersBuyingAll',
      security: [{ oauth2: ['read_orders'] }],
    },
  })
  .get('/my/orders/buying/by_uuid/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: MyModel.getMyOrdersBuyingBy_uuidByUuidParams,
    response: { default: t.Void() },
    detail: { tags: ['my'], operationId: 'getMyOrdersBuyingBy_uuidByUuid' },
  })
  .get('/my/orders/buying/unpaid', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Returns unpaid orders, newest first.',
      description: 'Returns unpaid orders, newest first.',
      operationId: 'getMyOrdersBuyingUnpaid',
      security: [{ oauth2: ['read_orders'] }],
    },
  })
  .get('/my/orders/buying/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MyModel.getMyOrdersBuyingByIdParams,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Returns order details for a buyer',
      description: 'Returns order details for a buyer',
      operationId: 'getMyOrdersBuyingById',
      security: [{ oauth2: ['read_orders'] }],
    },
  })
  .post('/my/orders/buying/:id/mark_received', ({ params }) => { throw new Error('Not implemented') }, {
    params: MyModel.postMyOrdersBuyingByIdMark_receivedParams,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Marks an order as received by the buyer',
      description: 'Marks an order as received by the buyer',
      operationId: 'postMyOrdersBuyingByIdMark_received',
      security: [{ oauth2: ['write_orders'] }],
    },
  })
  .get('/my/orders/selling/all', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Get all seller orders, newest first.',
      description: 'Get all seller orders, newest first.',
      operationId: 'getMyOrdersSellingAll',
      security: [{ oauth2: ['read_orders'] }],
    },
  })
  .get('/my/orders/selling/awaiting_shipment', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Get unpaid seller orders, newest first.',
      description: 'Get unpaid seller orders, newest first.',
      operationId: 'getMyOrdersSellingAwaiting_shipment',
      security: [{ oauth2: ['read_orders'] }],
    },
  })
  .get('/my/orders/selling/buyer_history/:buyer_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MyModel.getMyOrdersSellingBuyer_historyByBuyer_idParams,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'See previous orders from buyer',
      description: 'See previous orders from buyer',
      operationId: 'getMyOrdersSellingBuyer_historyByBuyer_id',
      security: [{ oauth2: ['read_orders'] }],
    },
  })
  .get('/my/orders/selling/by_uuid/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: MyModel.getMyOrdersSellingBy_uuidByUuidParams,
    response: { default: t.Void() },
    detail: { tags: ['my'], operationId: 'getMyOrdersSellingBy_uuidByUuid' },
  })
  .get('/my/orders/selling/unpaid', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Get unpaid seller orders, newest first.',
      description: 'Get unpaid seller orders, newest first.',
      operationId: 'getMyOrdersSellingUnpaid',
      security: [{ oauth2: ['read_orders'] }],
    },
  })
  .get('/my/orders/selling/:order_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MyModel.getMyOrdersSellingByOrder_idParams,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Returns order details for a seller',
      description: 'Returns order details for a seller',
      operationId: 'getMyOrdersSellingByOrder_id',
      security: [{ oauth2: ['read_orders'] }],
    },
  })
  .post('/my/orders/selling/:order_id/mark_picked_up', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MyModel.postMyOrdersSellingByOrder_idMark_picked_upParams,
    body: MyModel.postMyOrdersSellingByOrder_idMark_picked_upBody,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Marks an order as picked up',
      description: 'Marks an order as picked up',
      operationId: 'postMyOrdersSellingByOrder_idMark_picked_up',
      security: [{ oauth2: ['write_orders'] }],
    },
  })
  .post('/my/orders/selling/:order_id/ship', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MyModel.postMyOrdersSellingByOrder_idShipParams,
    body: MyModel.postMyOrdersSellingByOrder_idShipBody,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Marks an order as shipped',
      description: 'Marks an order as shipped',
      operationId: 'postMyOrdersSellingByOrder_idShip',
      security: [{ oauth2: ['write_orders'] }],
    },
  })
  .post('/my/orders/selling/:order_id/refund_requests', ({ params }) => { throw new Error('Not implemented') }, {
    params: MyModel.postMyOrdersSellingByOrder_idRefund_requestsParams,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Initiate a refund for a sold order',
      description: 'Initiate a refund for a sold order',
      operationId: 'postMyOrdersSellingByOrder_idRefund_requests',
      security: [{ oauth2: ['write_orders'] }],
    },
  })
  .get('/my/payments/selling', ({ query }) => { throw new Error('Not implemented') }, {
    query: MyModel.getMyPaymentsSellingQuery,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Get payments',
      description: 'Get payments',
      operationId: 'getMyPaymentsSelling',
      security: [{ oauth2: ['read_orders'] }],
    },
  })
  .get('/my/payments/selling/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MyModel.getMyPaymentsSellingByIdParams,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Get payment',
      description: 'Get payment',
      operationId: 'getMyPaymentsSellingById',
      security: [{ oauth2: ['read_orders'] }],
    },
  })
  .get('/my/payouts', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Get a list of payouts',
      description: 'Get a list of payouts',
      operationId: 'getMyPayouts',
      security: [{ oauth2: ['read_payouts'] }],
    },
  })
  .get('/my/payouts/:id/line_items', ({ params }) => { throw new Error('Not implemented') }, {
    params: MyModel.getMyPayoutsByIdLine_itemsParams,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Read the line items of a payout',
      description: 'Read the line items of a payout',
      operationId: 'getMyPayoutsByIdLine_items',
      security: [{ oauth2: ['read_payouts'] }],
    },
  })
  .get('/my/refund_requests/selling', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Get a list of refund requests as a seller',
      description: 'Get a list of refund requests as a seller',
      operationId: 'getMyRefund_requestsSelling',
      security: [{ oauth2: ['read_orders'] }],
    },
  })
  .put('/my/refund_requests/selling/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MyModel.putMyRefund_requestsSellingByIdParams,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Update a refund request for a sold order',
      description: 'Update a refund request for a sold order',
      operationId: 'putMyRefund_requestsSellingById',
      security: [{ oauth2: ['write_orders'] }],
    },
  })
  .get('/my/viewed_listings', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Get a list of your recently viewed listings.',
      description: 'Get a list of your recently viewed listings.',
      operationId: 'getMyViewed_listings',
      security: [{ oauth2: ['read_lists'] }],
    },
  })
  .get('/my/wishlist', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Get a list of wishlisted items',
      description: 'Get a list of wishlisted items',
      operationId: 'getMyWishlist',
      security: [{ oauth2: ['read_lists'] }],
    },
  })
  .put('/my/wishlist/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MyModel.putMyWishlistByIdParams,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Add a listing to your wishlist',
      description: 'Add a listing to your wishlist',
      operationId: 'putMyWishlistById',
      security: [{ oauth2: ['write_lists'] }],
    },
  })
  .delete('/my/wishlist/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MyModel.deleteMyWishlistByIdParams,
    response: { default: t.Void() },
    detail: {
      tags: ['my'],
      summary: 'Remove a listing from your wishlist',
      description: 'Remove a listing from your wishlist',
      operationId: 'deleteMyWishlistById',
      security: [{ oauth2: ['write_lists'] }],
    },
  })
