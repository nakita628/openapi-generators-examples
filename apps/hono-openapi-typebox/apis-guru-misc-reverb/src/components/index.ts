import { resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
        toStandardSchemaV1(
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
      ),
    },
  },
  description: 'the content of the request',
}
export const Body2RequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ body: Type.String() }))),
    },
  },
  description: 'the content of the request',
}
export const Body3RequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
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
      ),
    },
  },
  description: 'the content of the request',
}
