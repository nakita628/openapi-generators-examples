import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const conversationsHandler = new Hono()
  .post(
    '/conversations/:conversation_id/offer',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country_code: Schema.optionalKey(Schema.String),
          layaway_terms_slug: Schema.optionalKey(Schema.String),
          message: Schema.optionalKey(
            Schema.String.annotate({ description: 'Message to include with counter offer' }),
          ),
          offer_items: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                listing_id: Schema.String,
                price: Schema.String,
                shipping_price: Schema.String,
              }),
            ),
          ),
          price: Schema.optionalKey(
            Schema.Struct({
              amount: Schema.String.annotate({
                description:
                  'The amount of money being expressed, as a POSIX-compliant decimal number',
              }),
              currency: Schema.Literals([
                'USD',
                'CAD',
                'EUR',
                'GBP',
                'AUD',
                'JPY',
                'NZD',
                'MXN',
              ]).annotate({ description: 'The currency the money will be expressed in' }),
            }),
          ),
          quantity: Schema.optionalKey(Schema.String),
          recipient_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of the recipient of the offer. Required if you are the seller pushing an offer to a buyer.',
            }),
          ),
          region_code: Schema.optionalKey(Schema.String),
          shipping_price: Schema.optionalKey(
            Schema.Struct({
              amount: Schema.String.annotate({
                description:
                  'The amount of money being expressed, as a POSIX-compliant decimal number',
              }),
              currency: Schema.Literals([
                'USD',
                'CAD',
                'EUR',
                'GBP',
                'AUD',
                'JPY',
                'NZD',
                'MXN',
              ]).annotate({ description: 'The currency the money will be expressed in' }),
            }).annotate({ description: 'Shipping price (sellers only)' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:id/offer',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(
            Schema.String.annotate({ description: 'Message to include with counter offer' }),
          ),
          price: Schema.String.annotate({ description: 'Offer price' }),
          shipping_price: Schema.optionalKey(
            Schema.String.annotate({ description: 'Shipping price (sellers only)' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
