import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const keyHandler = new Hono()
  .get(
    '/key',
    tbValidator('query', Type.Object({ token: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/key', (c) => { throw new Error('Not implemented') })
  .options('/key', (c) => { throw new Error('Not implemented') })
  .delete('/key/:key', tbValidator('param', Type.Object({ key: Type.String() })), (c) => { throw new Error('Not implemented') })
  .options('/key/:key', tbValidator('param', Type.Object({ key: Type.String() })), (c) => { throw new Error('Not implemented') })
