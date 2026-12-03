import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const authkeyHandler = new Hono()
  .get(
    '/authkey',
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
  .put('/authkey', tbValidator('query', Type.Object({ auth_key: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/authkey',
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
    '/authkey',
    tbValidator(
      'query',
      Type.Object({ auth_key: Type.String(), comments: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
