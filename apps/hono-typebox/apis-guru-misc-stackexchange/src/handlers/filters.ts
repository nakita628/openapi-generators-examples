import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const filtersHandler = new Hono()
  .get(
    '/filters/create',
    tbValidator(
      'query',
      Type.Object({
        base: Type.Optional(Type.String()),
        exclude: Type.Optional(Type.String()),
        include: Type.Optional(Type.String()),
        unsafe: Type.Optional(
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
  .get(
    '/filters/:filters',
    tbValidator('param', Type.Object({ filters: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
