import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const cookiesHandler = new Hono()
  .get('/cookies', (c) => { throw new Error('Not implemented') })
  .get(
    '/cookies/delete',
    tbValidator('query', Type.Object({ freeform: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cookies/set',
    tbValidator('query', Type.Object({ freeform: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cookies/set/:name/:value',
    tbValidator('param', Type.Object({ name: Type.String(), value: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
