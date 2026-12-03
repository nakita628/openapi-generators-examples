import { Hono } from 'hono'
import { getGrantOffersHandler, getGrantOffersIdHandler } from '../routes'

export const grantOffersHandler = new Hono()
  .get(
    '/grantOffers',
    getGrantOffersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/grantOffers/:id',
    getGrantOffersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
