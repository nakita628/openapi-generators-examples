import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const loginHandler = new Hono()
  .get('/login', (c) => { throw new Error('Not implemented') })
  .post(
    '/login',
    tbValidator('query', Type.Object({ returnUrl: Type.Optional(Type.String()) })),
    tbValidator(
      'form',
      Type.Object({
        username: Type.Optional(Type.String()),
        password: Type.Optional(Type.String()),
        rememberMe: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
