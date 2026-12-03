import { Elysia, t } from 'elysia'
import { ListingsModel } from './model'

export const listings = new Elysia()
  .get('/listings', ({ query }) => { throw new Error('Not implemented') }, {
    query: ListingsModel.getListingsQuery,
    response: { default: t.Void() },
    detail: {
      tags: ['listings'],
      summary:
        'Default search of listings includes only used & handmade. Add a filter to view all listings or use the /listings/all endpoint.',
      description:
        'Default search of listings includes only used & handmade. Add a filter to view all listings or use the /listings/all endpoint.',
      operationId: 'getListings',
    },
  })
  .post('/listings', ({ body }) => { throw new Error('Not implemented') }, {
    body: ListingsModel.postListingsBody,
    response: { default: t.Void() },
    detail: {
      tags: ['listings'],
      summary: 'Create a listing',
      description: 'Create a listing',
      operationId: 'postListings',
      security: [{ oauth2: ['write_listings', 'write_listings_for_others'] }],
    },
  })
  .get('/listings/all', ({ query }) => { throw new Error('Not implemented') }, {
    query: ListingsModel.getListingsAllQuery,
    response: { default: t.Void() },
    detail: {
      tags: ['listings'],
      summary: 'All listings including used, handmade, and brand new',
      description: 'All listings including used, handmade, and brand new',
      operationId: 'getListingsAll',
    },
  })
  .get('/listings/facets/seller_location', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['listings'],
      summary: 'Individual facets',
      description: 'Individual facets',
      operationId: 'getListingsFacetsSeller_location',
    },
  })
  .get('/listings/:listing_id/negotiation', ({ params }) => { throw new Error('Not implemented') }, {
    params: ListingsModel.getListingsByListing_idNegotiationParams,
    response: { default: t.Void() },
    detail: {
      tags: ['listings'],
      summary: 'Returns the latest negotiation for the requesting user given a listing id',
      description: 'Returns the latest negotiation for the requesting user given a listing id',
      operationId: 'getListingsByListing_idNegotiation',
      security: [{ oauth2: ['read_offers'] }],
    },
  })
  .post('/listings/:listing_id/offer', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ListingsModel.postListingsByListing_idOfferParams,
    body: ListingsModel.postListingsByListing_idOfferBody,
    response: { default: t.Void() },
    detail: {
      tags: ['listings'],
      summary: 'Make an offer to the seller of a listing',
      description: 'Make an offer to the seller of a listing',
      operationId: 'postListingsByListing_idOffer',
      security: [{ oauth2: ['write_offers'] }],
    },
  })
  .get('/listings/:listing_id/bump', ({ params }) => { throw new Error('Not implemented') }, {
    params: ListingsModel.getListingsByListing_idBumpParams,
    response: { default: t.Void() },
    detail: {
      tags: ['listings'],
      summary: 'View available bump tiers and stats for a listing',
      description: 'View available bump tiers and stats for a listing',
      operationId: 'getListingsByListing_idBump',
      security: [{ oauth2: ['read_listings'] }],
    },
  })
  .post('/listings/:listing_id/bump/:budget_type', ({ params }) => { throw new Error('Not implemented') }, {
    params: ListingsModel.postListingsByListing_idBumpByBudget_typeParams,
    response: { default: t.Void() },
    detail: {
      tags: ['listings'],
      summary: 'Bump a listing',
      description: 'Bump a listing',
      operationId: 'postListingsByListing_idBumpByBudget_type',
      security: [{ oauth2: ['write_listings'] }],
    },
  })
  .post('/listings/:listing_id/conversations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ListingsModel.postListingsByListing_idConversationsParams,
    body: ListingsModel.postListingsByListing_idConversationsBody,
    response: { default: t.Void() },
    detail: {
      tags: ['listings'],
      summary: 'Start a conversation with a seller',
      description: 'Start a conversation with a seller',
      operationId: 'postListingsByListing_idConversations',
      security: [{ oauth2: ['write_messages'] }],
    },
  })
  .get('/listings/:listing_id/images', ({ params }) => { throw new Error('Not implemented') }, {
    params: ListingsModel.getListingsByListing_idImagesParams,
    response: { default: t.Void() },
    detail: {
      tags: ['listings'],
      summary: 'View the images associated with a particular listing',
      description: 'View the images associated with a particular listing',
      operationId: 'getListingsByListing_idImages',
      security: [{ oauth2: ['read_listings'] }],
    },
  })
  .delete('/listings/:listing_id/images/:image_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ListingsModel.deleteListingsByListing_idImagesByImage_idParams,
    response: { default: t.Void() },
    detail: {
      tags: ['listings'],
      summary: 'Delete an image from a listing',
      description: 'Delete an image from a listing',
      operationId: 'deleteListingsByListing_idImagesByImage_id',
      security: [{ oauth2: ['write_listings'] }],
    },
  })
  .get('/listings/:listing_id/sales', ({ params }) => { throw new Error('Not implemented') }, {
    params: ListingsModel.getListingsByListing_idSalesParams,
    response: { default: t.Void() },
    detail: {
      tags: ['listings'],
      summary: 'See all sales that include a listing.',
      description: 'See all sales that include a listing.',
      operationId: 'getListingsByListing_idSales',
    },
  })
  .get('/listings/:listing_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ListingsModel.getListingsByListing_idParams,
    response: { default: t.Void() },
    detail: {
      tags: ['listings'],
      summary: 'Listing details',
      description: 'Listing details',
      operationId: 'getListingsByListing_id',
    },
  })
  .put('/listings/:listing_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ListingsModel.putListingsByListing_idParams,
    body: ListingsModel.putListingsByListing_idBody,
    response: { default: t.Void() },
    detail: {
      tags: ['listings'],
      summary: 'Update a listing',
      description: 'Update a listing',
      operationId: 'putListingsByListing_id',
      security: [{ oauth2: ['write_listings'] }],
    },
  })
  .delete('/listings/:listing_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ListingsModel.deleteListingsByListing_idParams,
    response: { default: t.Void() },
    detail: {
      tags: ['listings'],
      summary: 'Delete a draft listing. Cannot be used on non-drafts.',
      description: 'Delete a draft listing. Cannot be used on non-drafts.',
      operationId: 'deleteListingsByListing_id',
      security: [{ oauth2: ['write_listings'] }],
    },
  })
  .get('/listings/:listing_id/edit', ({ params }) => { throw new Error('Not implemented') }, {
    params: ListingsModel.getListingsByListing_idEditParams,
    response: { default: t.Void() },
    detail: {
      tags: ['listings'],
      summary: 'Edit listing.',
      description: 'Edit listing.',
      operationId: 'getListingsByListing_idEdit',
      security: [{ oauth2: ['write_listings'] }],
    },
  })
  .post('/listings/:listing_id/flag', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ListingsModel.postListingsByListing_idFlagParams,
    body: ListingsModel.postListingsByListing_idFlagBody,
    response: { default: t.Void() },
    detail: {
      tags: ['listings'],
      summary: 'Flag a listing for inappropriate content or fraud',
      description: 'Flag a listing for inappropriate content or fraud',
      operationId: 'postListingsByListing_idFlag',
    },
  })
  .get('/listings/:listing_id/reviews', ({ params }) => { throw new Error('Not implemented') }, {
    params: ListingsModel.getListingsByListing_idReviewsParams,
    response: { default: t.Void() },
    detail: {
      tags: ['listings'],
      summary: 'View reviews of a listing',
      description: 'View reviews of a listing',
      operationId: 'getListingsByListing_idReviews',
    },
  })
  .post('/listings/:listing_id/reviews', ({ params }) => { throw new Error('Not implemented') }, {
    params: ListingsModel.postListingsByListing_idReviewsParams,
    response: { default: t.Void() },
    detail: {
      tags: ['listings'],
      summary: 'Create a review for a listing',
      description: 'Create a review for a listing',
      operationId: 'postListingsByListing_idReviews',
      security: [{ oauth2: ['write_reviews'] }],
    },
  })
  .get('/listings/:listing_id/similar_listings', ({ params }) => { throw new Error('Not implemented') }, {
    params: ListingsModel.getListingsByListing_idSimilar_listingsParams,
    response: { default: t.Void() },
    detail: {
      tags: ['listings'],
      summary: 'Listing details',
      description: 'Listing details',
      operationId: 'getListingsByListing_idSimilar_listings',
    },
  })
