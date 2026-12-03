import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ShippingQuoteRequestSchema } from '../components'

export const shippingQuoteHandler = new Hono()
  .post(
    '/shipping_quote',
    sValidator('header', v.object({ 'x-ebay-c-marketplace-id': v.string() })),
    sValidator(
      'json',
      v.pipe(
        ShippingQuoteRequestSchema,
        v.description('The request object for <b>createShippingQuote</b>.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipping_quote/:shippingQuoteId',
    sValidator('param', v.object({ shippingQuoteId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
