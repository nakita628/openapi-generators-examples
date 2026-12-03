import { Hono } from 'hono'
import {
  getListingsHandler,
  postListingsHandler,
  getListingsAllHandler,
  getListingsFacetsSellerLocationHandler,
  getListingsIdNegotiationHandler,
  postListingsIdOfferHandler,
  getListingsListingIdBumpHandler,
  postListingsListingIdBumpBudgetTypeHandler,
  postListingsListingIdConversationsHandler,
  getListingsListingIdImagesHandler,
  deleteListingsListingIdImagesImageIdHandler,
  getListingsListingIdSalesHandler,
  getListingsSlugHandler,
  putListingsSlugHandler,
  deleteListingsSlugHandler,
  getListingsSlugEditHandler,
  postListingsSlugFlagHandler,
  getListingsSlugReviewsHandler,
  postListingsSlugReviewsHandler,
  getListingsSlugSimilarListingsHandler,
} from '../routes'

export const listingsHandler = new Hono()
  .get(
    '/listings',
    getListingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/listings',
    postListingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/listings/all',
    getListingsAllHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/listings/facets/seller_location',
    getListingsFacetsSellerLocationHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/listings/:id/negotiation',
    getListingsIdNegotiationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/listings/:id/offer',
    postListingsIdOfferHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/listings/:listing_id/bump',
    getListingsListingIdBumpHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/listings/:listing_id/bump/:budget_type',
    postListingsListingIdBumpBudgetTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/listings/:listing_id/conversations',
    postListingsListingIdConversationsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/listings/:listing_id/images',
    getListingsListingIdImagesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/listings/:listing_id/images/:image_id',
    deleteListingsListingIdImagesImageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/listings/:listing_id/sales',
    getListingsListingIdSalesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/listings/:slug',
    getListingsSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/listings/:slug',
    putListingsSlugHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/listings/:slug',
    deleteListingsSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/listings/:slug/edit',
    getListingsSlugEditHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/listings/:slug/flag',
    postListingsSlugFlagHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/listings/:slug/reviews',
    getListingsSlugReviewsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/listings/:slug/reviews',
    postListingsSlugReviewsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/listings/:slug/similar_listings',
    getListingsSlugSimilarListingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
