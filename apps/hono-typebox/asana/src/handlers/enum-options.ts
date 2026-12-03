import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { EnumOptionSchema } from '../components'

export const enumOptionsHandler = new Hono().put(
  '/enum_options/:enum_option_gid',
  tbValidator('param', Type.Object({ enum_option_gid: Type.String() })),
  tbValidator(
    'query',
    Type.Object({
      opt_pretty: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      opt_fields: Type.Optional(
        Type.Array(
          Type.Union([Type.Literal('color'), Type.Literal('enabled'), Type.Literal('name')]),
        ),
      ),
    }),
  ),
  tbValidator('json', Type.Object({ data: Type.Optional(EnumOptionSchema) })),
  (c) => { throw new Error('Not implemented') },
)
