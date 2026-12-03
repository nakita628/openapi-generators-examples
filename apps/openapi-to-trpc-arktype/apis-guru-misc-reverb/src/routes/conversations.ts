import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const conversationsRouter = t.router({
  postConversationsConversationIdOffer: t.procedure
    .input(
      type({
        conversation_id: 'string',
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsIdOffer: t.procedure
    .input(
      type({
        id: 'string',
        'message?': type('string').describe('Message to include with counter offer'),
        price: type('string').describe('Offer price'),
        'shipping_price?': type('string').describe('Shipping price (sellers only)'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
