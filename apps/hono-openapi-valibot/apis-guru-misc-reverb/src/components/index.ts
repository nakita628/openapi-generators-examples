import { resolver } from 'hono-openapi'
import * as v from 'valibot'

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
        v.partial(
          v.object({
            country_code: v.string(),
            layaway_terms_slug: v.string(),
            message: v.pipe(v.string(), v.description('Message to include with counter offer')),
            offer_items: v.array(
              v.object({ listing_id: v.string(), price: v.string(), shipping_price: v.string() }),
            ),
            price: v.object({
              amount: v.pipe(
                v.string(),
                v.description(
                  'The amount of money being expressed, as a POSIX-compliant decimal number',
                ),
              ),
              currency: v.pipe(
                v.picklist(['USD', 'CAD', 'EUR', 'GBP', 'AUD', 'JPY', 'NZD', 'MXN']),
                v.description('The currency the money will be expressed in'),
              ),
            }),
            quantity: v.string(),
            recipient_id: v.pipe(
              v.string(),
              v.description(
                'ID of the recipient of the offer. Required if you are the seller pushing an offer to a buyer.',
              ),
            ),
            region_code: v.string(),
            shipping_price: v.pipe(
              v.object({
                amount: v.pipe(
                  v.string(),
                  v.description(
                    'The amount of money being expressed, as a POSIX-compliant decimal number',
                  ),
                ),
                currency: v.pipe(
                  v.picklist(['USD', 'CAD', 'EUR', 'GBP', 'AUD', 'JPY', 'NZD', 'MXN']),
                  v.description('The currency the money will be expressed in'),
                ),
              }),
              v.description('Shipping price (sellers only)'),
            ),
          }),
        ),
      ),
    },
  },
  description: 'the content of the request',
}
export const Body2RequestBody = {
  content: { 'application/json': { schema: resolver(v.object({ body: v.string() })) } },
  description: 'the content of the request',
}
export const Body3RequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.object({
          message: v.optional(
            v.pipe(v.string(), v.description('Message to include with counter offer')),
          ),
          price: v.pipe(v.string(), v.description('Offer price')),
          shipping_price: v.optional(
            v.pipe(v.string(), v.description('Shipping price (sellers only)')),
          ),
        }),
      ),
    },
  },
  description: 'the content of the request',
}
