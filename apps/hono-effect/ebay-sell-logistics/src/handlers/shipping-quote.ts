import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ShippingQuoteRequestSchema } from '../components'

export const shippingQuoteHandler = new Hono()
  .post(
    '/shipping_quote',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-ebay-c-marketplace-id': Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        ShippingQuoteRequestSchema.annotate({
          description: 'The request object for <b>createShippingQuote</b>.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipping_quote/:shippingQuoteId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ shippingQuoteId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
