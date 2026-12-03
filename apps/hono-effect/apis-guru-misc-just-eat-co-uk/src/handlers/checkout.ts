import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CheckoutUpdateRequestSchema } from '../components'

export const checkoutHandler = new Hono()
  .get(
    '/checkout/:tenant/:checkoutId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenant: Schema.String, checkoutId: Schema.String }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ 'user-agent': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/checkout/:tenant/:checkoutId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenant: Schema.String, checkoutId: Schema.String }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ 'user-agent': Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CheckoutUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checkout/:tenant/:checkoutId/fulfilment/availabletimes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenant: Schema.String, checkoutId: Schema.String }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ 'user-agent': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
