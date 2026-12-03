import { Hono } from 'hono'
import { postShippingQuoteHandler, getShippingQuoteShippingQuoteIdHandler } from '../routes'

export const shippingQuoteHandler = new Hono()
  .post(
    '/shipping_quote',
    postShippingQuoteHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shipping_quote/:shippingQuoteId',
    getShippingQuoteShippingQuoteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
