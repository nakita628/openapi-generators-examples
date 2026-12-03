import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const facetsHandler = new Hono().get(
  '/facets/:facets',
  tbValidator(
    'param',
    Type.Object({
      facets: Type.Optional(Type.Union([Type.String({ default: '/' }), Type.Null()])),
    }),
  ),
  tbValidator(
    'query',
    Type.Object({
      query: Type.Optional(Type.String()),
      locale: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      hideUnavailableItems: Type.Optional(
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
