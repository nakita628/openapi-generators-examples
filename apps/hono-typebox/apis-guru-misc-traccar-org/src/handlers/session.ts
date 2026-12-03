import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const sessionHandler = new Hono()
  .get(
    '/session',
    tbValidator('query', Type.Object({ token: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/session',
    tbValidator('form', Type.Object({ email: Type.String(), password: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/session', (c) => { throw new Error('Not implemented') })
