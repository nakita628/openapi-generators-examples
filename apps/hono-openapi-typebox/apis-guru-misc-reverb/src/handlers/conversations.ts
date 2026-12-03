import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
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
    validator('param', toStandardSchemaV1(Type.Object({ conversation_id: Type.String() }))),
    validator(
      'json',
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
