import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const appkeyHandler = new Hono()
  .put('/appkey', tbValidator('query', Type.Object({ app_key: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/appkey',
    tbValidator(
      'query',
      Type.Object({
        username: Type.String(),
        password: Type.String(),
        supportsYubikey: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/appkey',
    tbValidator(
      'query',
      Type.Object({ app_key: Type.String(), comments: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
