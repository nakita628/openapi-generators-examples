import { Hono } from 'hono'
import {
  getShopsIdStorefrontsHandler,
  getShopsShopIdShippingProfilesHandler,
  getShopsSlugHandler,
  getShopsSlugFeedbackHandler,
  getShopsSlugFeedbackBuyerHandler,
  getShopsSlugFeedbackSellerHandler,
} from '../routes'

export const shopsHandler = new Hono()
  .get(
    '/shops/:id/storefronts',
    getShopsIdStorefrontsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shops/:shop_id/shipping_profiles',
    getShopsShopIdShippingProfilesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shops/:slug',
    getShopsSlugHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shops/:slug/feedback',
    getShopsSlugFeedbackHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shops/:slug/feedback/buyer',
    getShopsSlugFeedbackBuyerHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shops/:slug/feedback/seller',
    getShopsSlugFeedbackSellerHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
