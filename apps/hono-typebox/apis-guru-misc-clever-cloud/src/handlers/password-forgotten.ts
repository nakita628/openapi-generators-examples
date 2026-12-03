import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const passwordForgottenHandler = new Hono()
  .get('/password_forgotten', (c) => { throw new Error('Not implemented') })
  .post(
    '/password_forgotten',
    tbValidator(
      'query',
      Type.Object({
        login: Type.Optional(Type.String()),
        drop_tokens: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ testerpass: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/password_forgotten/:key',
    tbValidator('param', Type.Object({ key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/password_forgotten/:key',
    tbValidator('param', Type.Object({ key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ pass: Type.Optional(Type.String()), pass2: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
