import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const registerHandler = new Hono().post(
  '/register',
  tbValidator(
    'query',
    Type.Object({
      email: Type.String({ format: 'email' }),
      password: Type.String(),
      cgu: Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
      firstname: Type.Optional(Type.String()),
      lastname: Type.Optional(Type.String()),
      metadata: Type.Optional(Type.Union([Type.Array(Type.Any()), Type.Null()])),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
