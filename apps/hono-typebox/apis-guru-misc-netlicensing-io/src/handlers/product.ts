import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const productHandler = new Hono()
  .get('/product', (c) => { throw new Error('Not implemented') })
  .post(
    '/product',
    tbValidator(
      'form',
      Type.Object({
        active: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
        description: Type.Optional(Type.String({ description: 'Product description.' })),
        licenseeAutoCreate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        licensingInfo: Type.Optional(Type.String({ description: 'Licensing information.' })),
        name: Type.String({
          description:
            'Product name. Together with the version identifies the Product for the end customer.',
        }),
        number: Type.Optional(
          Type.String({
            description:
              'Unique number that identifies the Product. Vendor can assign this number when creating a Product or let NetLicensing generate one.',
          }),
        ),
        vatMode: Type.Optional(
          Type.Union([Type.Literal('GROSS'), Type.Literal('NET')], {
            description: 'Vat mode for Product. Supported types: GROSS, NET',
          }),
        ),
        version: Type.String({
          description: 'Product version. Convenience parameter, additional to the Product name.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/product/:productNumber',
    tbValidator('param', Type.Object({ productNumber: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/product/:productNumber',
    tbValidator('param', Type.Object({ productNumber: Type.String() })),
    tbValidator(
      'form',
      Type.Object({
        active: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        description: Type.Optional(Type.String({ description: 'Product description.' })),
        licenseeAutoCreate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        licensingInfo: Type.Optional(Type.String({ description: 'Licensing information.' })),
        name: Type.Optional(
          Type.String({
            description:
              'Product name. Together with the version identifies the Product for the end customer.',
          }),
        ),
        number: Type.Optional(Type.String({ description: 'New Product number (update)' })),
        vatMode: Type.Optional(
          Type.Union([Type.Literal('GROSS'), Type.Literal('NET')], {
            description: 'Vat mode for Product. Supported types: GROSS, NET',
          }),
        ),
        version: Type.Optional(
          Type.String({
            description: 'Product version. Convenience parameter, additional to the Product name.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/product/:productNumber',
    tbValidator('param', Type.Object({ productNumber: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        forceCascade: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
