import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const geocodeAddressHandler = new Hono().get(
  '/geocode-address',
  tbValidator(
    'query',
    Type.Object({
      address: Type.Optional(Type.String()),
      'house-number': Type.Optional(Type.String()),
      street: Type.Optional(Type.String()),
      city: Type.Optional(Type.String()),
      county: Type.Optional(Type.String()),
      state: Type.Optional(Type.String()),
      'postal-code': Type.Optional(Type.String()),
      'country-code': Type.Optional(Type.String()),
      'language-code': Type.Optional(Type.String({ default: 'en' })),
      'fuzzy-search': Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            default: 'false',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
