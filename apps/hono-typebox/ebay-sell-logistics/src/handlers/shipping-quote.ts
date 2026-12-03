import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ShippingQuoteRequestSchema } from '../components'

export const shippingQuoteHandler = new Hono()
  .post(
    '/shipping_quote',
    tbValidator('header', Type.Object({ 'x-ebay-c-marketplace-id': Type.String() })),
    tbValidator('json', ShippingQuoteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipping_quote/:shippingQuoteId',
    tbValidator('param', Type.Object({ shippingQuoteId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
