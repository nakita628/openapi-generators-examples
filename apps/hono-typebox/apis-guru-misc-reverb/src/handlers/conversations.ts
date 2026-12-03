import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const conversationsHandler = new Hono()
  .post(
    '/conversations/:conversation_id/offer',
    tbValidator('param', Type.Object({ conversation_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        country_code: Type.Optional(Type.String()),
        layaway_terms_slug: Type.Optional(Type.String()),
        message: Type.Optional(
          Type.String({ description: 'Message to include with counter offer' }),
        ),
        offer_items: Type.Optional(
          Type.Array(
            Type.Object({
              listing_id: Type.String(),
              price: Type.String(),
              shipping_price: Type.String(),
            }),
          ),
        ),
        price: Type.Optional(
          Type.Object({
            amount: Type.String({
              description:
                'The amount of money being expressed, as a POSIX-compliant decimal number',
            }),
            currency: Type.Union(
              [
                Type.Literal('USD'),
                Type.Literal('CAD'),
                Type.Literal('EUR'),
                Type.Literal('GBP'),
                Type.Literal('AUD'),
                Type.Literal('JPY'),
                Type.Literal('NZD'),
                Type.Literal('MXN'),
              ],
              { description: 'The currency the money will be expressed in' },
            ),
          }),
        ),
        quantity: Type.Optional(Type.String()),
        recipient_id: Type.Optional(
          Type.String({
            description:
              'ID of the recipient of the offer. Required if you are the seller pushing an offer to a buyer.',
          }),
        ),
        region_code: Type.Optional(Type.String()),
        shipping_price: Type.Optional(
          Type.Object(
            {
              amount: Type.String({
                description:
                  'The amount of money being expressed, as a POSIX-compliant decimal number',
              }),
              currency: Type.Union(
                [
                  Type.Literal('USD'),
                  Type.Literal('CAD'),
                  Type.Literal('EUR'),
                  Type.Literal('GBP'),
                  Type.Literal('AUD'),
                  Type.Literal('JPY'),
                  Type.Literal('NZD'),
                  Type.Literal('MXN'),
                ],
                { description: 'The currency the money will be expressed in' },
              ),
            },
            { description: 'Shipping price (sellers only)' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:id/offer',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        message: Type.Optional(
          Type.String({ description: 'Message to include with counter offer' }),
        ),
        price: Type.String({ description: 'Offer price' }),
        shipping_price: Type.Optional(
          Type.String({ description: 'Shipping price (sellers only)' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
