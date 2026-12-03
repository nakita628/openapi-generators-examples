import { Hono } from 'hono'
import { getProductOfferingsHandler, getProductOfferingsIdHandler } from '../routes'

export const productOfferingsHandler = new Hono()
  .get(
    '/product-offerings',
    getProductOfferingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/product-offerings/:id',
    getProductOfferingsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
