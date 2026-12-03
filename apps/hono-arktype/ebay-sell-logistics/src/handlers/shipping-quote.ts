import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ShippingQuoteRequestSchema } from '../components'

export const shippingQuoteHandler = new Hono()
  .post(
    '/shipping_quote',
    sValidator('header', type({ 'x-ebay-c-marketplace-id': 'string' })),
    sValidator(
      'json',
      ShippingQuoteRequestSchema.describe('The request object for <b>createShippingQuote</b>.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipping_quote/:shippingQuoteId',
    sValidator('param', type({ shippingQuoteId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
