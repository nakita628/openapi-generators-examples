import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TypeEnumSchema, FormatEnumSchema } from '../components'

export const exchangesHandler = new Hono().get(
  '/exchanges',
  tbValidator(
    'query',
    Type.Object({
      type: Type.Optional(TypeEnumSchema),
      name: Type.Optional(Type.String()),
      code: Type.Optional(Type.String()),
      country: Type.Optional(Type.String()),
      format: Type.Optional(FormatEnumSchema),
      delimiter: Type.Optional(Type.String({ default: ';' })),
      show_plan: Type.Optional(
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
