import { Hono } from 'hono'
import {
  getDynamicOffersHandler,
  postDynamicOffersIdCalculateHandler,
  postDynamicOffersIdGrantOfferHandler,
} from '../routes'

export const dynamicOffersHandler = new Hono()
  .get(
    '/dynamicOffers',
    getDynamicOffersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dynamicOffers/:id/calculate',
    postDynamicOffersIdCalculateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dynamicOffers/:id/grantOffer',
    postDynamicOffersIdGrantOfferHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
