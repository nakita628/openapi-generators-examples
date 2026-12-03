import { resolver } from 'hono-openapi'
import { type } from 'arktype'

export const Oauth2SecurityScheme = {
  flows: {
    clientCredentials: {
      scopes: {
        public: '',
        read_feedback: '*Originally missing*',
        read_listings: '*Originally missing*',
        read_lists: '*Originally missing*',
        read_messages: '*Originally missing*',
        read_offers: '*Originally missing*',
        read_orders: '*Originally missing*',
        read_payouts: '*Originally missing*',
        read_profile: '*Originally missing*',
        write_feedback: '*Originally missing*',
        write_listings: '*Originally missing*',
        write_listings_for_others: '*Originally missing*',
        write_lists: '*Originally missing*',
        write_messages: '*Originally missing*',
        write_offers: '*Originally missing*',
        write_orders: '*Originally missing*',
        write_profile: '*Originally missing*',
        write_reviews: '*Originally missing*',
      },
      tokenUrl: 'https://reverb.com/oauth/token',
    },
  },
  type: 'oauth2',
}

export const BodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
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
            currency: type(
              "'USD' | 'CAD' | 'EUR' | 'GBP' | 'AUD' | 'JPY' | 'NZD' | 'MXN'",
            ).describe('The currency the money will be expressed in'),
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
            currency: type(
              "'USD' | 'CAD' | 'EUR' | 'GBP' | 'AUD' | 'JPY' | 'NZD' | 'MXN'",
            ).describe('The currency the money will be expressed in'),
          }).describe('Shipping price (sellers only)'),
        }),
      ),
    },
  },
  description: 'the content of the request',
}
export const Body2RequestBody = {
  content: { 'application/json': { schema: resolver(type({ body: 'string' })) } },
  description: 'the content of the request',
}
export const Body3RequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'message?': type('string').describe('Message to include with counter offer'),
          price: type('string').describe('Offer price'),
          'shipping_price?': type('string').describe('Shipping price (sellers only)'),
        }),
      ),
    },
  },
  description: 'the content of the request',
}
