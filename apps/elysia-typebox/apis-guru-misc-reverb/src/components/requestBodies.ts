import { t } from 'elysia'

export const BodyRequestBodySchema = t.Object({
  country_code: t.Optional(t.String()),
  layaway_terms_slug: t.Optional(t.String()),
  message: t.Optional(t.String({ description: 'Message to include with counter offer' })),
  offer_items: t.Optional(
    t.Array(t.Object({ listing_id: t.String(), price: t.String(), shipping_price: t.String() })),
  ),
  price: t.Optional(
    t.Object({
      amount: t.String({
        description: 'The amount of money being expressed, as a POSIX-compliant decimal number',
      }),
      currency: t.UnionEnum(['USD', 'CAD', 'EUR', 'GBP', 'AUD', 'JPY', 'NZD', 'MXN'], {
        description: 'The currency the money will be expressed in',
        default: undefined,
      }),
    }),
  ),
  quantity: t.Optional(t.String()),
  recipient_id: t.Optional(
    t.String({
      description:
        'ID of the recipient of the offer. Required if you are the seller pushing an offer to a buyer.',
    }),
  ),
  region_code: t.Optional(t.String()),
  shipping_price: t.Optional(
    t.Object(
      {
        amount: t.String({
          description: 'The amount of money being expressed, as a POSIX-compliant decimal number',
        }),
        currency: t.UnionEnum(['USD', 'CAD', 'EUR', 'GBP', 'AUD', 'JPY', 'NZD', 'MXN'], {
          description: 'The currency the money will be expressed in',
          default: undefined,
        }),
      },
      { description: 'Shipping price (sellers only)' },
    ),
  ),
})

export const Body2RequestBodySchema = t.Object({ body: t.String() })

export const Body3RequestBodySchema = t.Object({
  message: t.Optional(t.String({ description: 'Message to include with counter offer' })),
  price: t.String({ description: 'Offer price' }),
  shipping_price: t.Optional(t.String({ description: 'Shipping price (sellers only)' })),
})
