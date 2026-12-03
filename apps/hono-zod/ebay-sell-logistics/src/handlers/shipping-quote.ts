import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ShippingQuoteRequestSchema } from '../components'

export const shippingQuoteHandler = new Hono()
  .post(
    '/shipping_quote',
    sValidator('header', z.object({ 'x-ebay-c-marketplace-id': z.string() })),
    sValidator(
      'json',
      ShippingQuoteRequestSchema.meta({
        description: 'The request object for <b>createShippingQuote</b>.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipping_quote/:shippingQuoteId',
    sValidator('param', z.object({ shippingQuoteId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
