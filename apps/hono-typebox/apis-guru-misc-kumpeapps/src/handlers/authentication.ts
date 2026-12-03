import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const authenticationHandler = new Hono()
  .put(
    '/authentication/appkey',
    tbValidator('query', Type.Object({ app_key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authentication/appkey',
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
    '/authentication/appkey',
    tbValidator(
      'query',
      Type.Object({ app_key: Type.String(), comments: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authentication/authkey',
    tbValidator(
      'query',
      Type.Object({
        username: Type.String(),
        password: Type.String(),
        otp: Type.Optional(Type.String()),
        deviceName: Type.Optional(Type.String()),
        identifierForVendor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/authentication/authkey',
    tbValidator('query', Type.Object({ auth_key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authentication/authkey',
    tbValidator(
      'query',
      Type.Object({
        username: Type.String(),
        password: Type.String(),
        otp: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/authentication/authkey',
    tbValidator(
      'query',
      Type.Object({ auth_key: Type.String(), comments: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authentication/verifyotp',
    tbValidator('query', Type.Object({ otp: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
