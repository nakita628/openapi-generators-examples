import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const standardHandler = new Hono().get(
  '/standard/:format',
  tbValidator(
    'param',
    Type.Object({ format: Type.Union([Type.Literal('json'), Type.Literal('xml')]) }),
  ),
  tbValidator(
    'query',
    Type.Object({
      number: Type.String({ pattern: '^[0-9-+\\(\\)\\s]*$' }),
      country: Type.Optional(Type.String({ pattern: '[A-Z]{2}' })),
      cnam: Type.Optional(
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
