import { Hono } from 'hono'
import { getGrantOffersHandler, getGrantOffersGrantOfferIdHandler } from '../routes'

export const grantOffersHandler = new Hono()
  .get(
    '/grantOffers',
    getGrantOffersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/grantOffers/:grantOfferId',
    getGrantOffersGrantOfferIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
