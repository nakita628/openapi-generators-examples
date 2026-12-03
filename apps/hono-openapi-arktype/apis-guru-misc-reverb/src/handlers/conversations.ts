import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const conversationsHandler = new Hono()
  .post(
    '/conversations/:conversation_id/offer',
    describeRoute({
      description: 'Make an offer to the other participant in the conversation',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_offers'] }],
      summary: 'Make an offer to the other participant in the conversation',
      tags: ['conversations'],
    }),
    validator('param', type({ conversation_id: 'string' })),
    validator(
      'json',
      type({
        'country_code?': 'string',
        'layaway_terms_slug?': 'string',
        'message?': type('string').describe('Message to include with counter offer'),
        'offer_items?': type(
          type({ listing_id: 'string', price: 'string', shipping_price: 'string' }),
        ).array(),
        'price?': type({
          amount: type('string').describe(
            'The amount of money being expressed, as a POSIX-compliant decimal number',
          ),
          currency: type("'USD' | 'CAD' | 'EUR' | 'GBP' | 'AUD' | 'JPY' | 'NZD' | 'MXN'").describe(
            'The currency the money will be expressed in',
          ),
        }),
        'quantity?': 'string',
        'recipient_id?': type('string').describe(
          'ID of the recipient of the offer. Required if you are the seller pushing an offer to a buyer.',
        ),
        'region_code?': 'string',
        'shipping_price?': type({
          amount: type('string').describe(
            'The amount of money being expressed, as a POSIX-compliant decimal number',
          ),
          currency: type("'USD' | 'CAD' | 'EUR' | 'GBP' | 'AUD' | 'JPY' | 'NZD' | 'MXN'").describe(
            'The currency the money will be expressed in',
          ),
        }).describe('Shipping price (sellers only)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:id/offer',
    describeRoute({
      description: 'Make an offer to the other participant in the conversation',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_offers'] }],
      summary: 'Make an offer to the other participant in the conversation',
      tags: ['conversations'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'json',
      type({
        'message?': type('string').describe('Message to include with counter offer'),
        price: type('string').describe('Offer price'),
        'shipping_price?': type('string').describe('Shipping price (sellers only)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
