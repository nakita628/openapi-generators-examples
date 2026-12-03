import { resolver } from 'hono-openapi'
import { Schema } from 'effect'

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
    },
  },
  description: 'the content of the request',
}
export const Body2RequestBody = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({ body: Schema.String }))),
    },
  },
  description: 'the content of the request',
}
export const Body3RequestBody = {
  content: {
    'application/json': {
      schema: resolver(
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
    },
  },
  description: 'the content of the request',
}
