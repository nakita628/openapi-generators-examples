import { resolver } from 'hono-openapi'
import * as z from 'zod'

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
        z.object({
          country_code: z.string().exactOptional(),
          layaway_terms_slug: z.string().exactOptional(),
          message: z
            .string()
            .meta({ description: 'Message to include with counter offer' })
            .exactOptional(),
          offer_items: z
            .array(
              z.object({ listing_id: z.string(), price: z.string(), shipping_price: z.string() }),
            )
            .exactOptional(),
          price: z
            .object({
              amount: z
                .string()
                .meta({
                  description:
                    'The amount of money being expressed, as a POSIX-compliant decimal number',
                }),
              currency: z
                .enum(['USD', 'CAD', 'EUR', 'GBP', 'AUD', 'JPY', 'NZD', 'MXN'])
                .meta({ description: 'The currency the money will be expressed in' }),
            })
            .exactOptional(),
          quantity: z.string().exactOptional(),
          recipient_id: z
            .string()
            .meta({
              description:
                'ID of the recipient of the offer. Required if you are the seller pushing an offer to a buyer.',
            })
            .exactOptional(),
          region_code: z.string().exactOptional(),
          shipping_price: z
            .object({
              amount: z
                .string()
                .meta({
                  description:
                    'The amount of money being expressed, as a POSIX-compliant decimal number',
                }),
              currency: z
                .enum(['USD', 'CAD', 'EUR', 'GBP', 'AUD', 'JPY', 'NZD', 'MXN'])
                .meta({ description: 'The currency the money will be expressed in' }),
            })
            .meta({ description: 'Shipping price (sellers only)' })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'the content of the request',
}
export const Body2RequestBody = {
  content: { 'application/json': { schema: resolver(z.object({ body: z.string() })) } },
  description: 'the content of the request',
}
export const Body3RequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          message: z
            .string()
            .meta({ description: 'Message to include with counter offer' })
            .exactOptional(),
          price: z.string().meta({ description: 'Offer price' }),
          shipping_price: z
            .string()
            .meta({ description: 'Shipping price (sellers only)' })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'the content of the request',
}
