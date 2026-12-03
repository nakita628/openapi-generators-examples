import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const setsHandler = new Hono()
  .get('/sets', (c) => { throw new Error('Not implemented') })
  .get('/sets/:set', tbValidator('param', Type.Object({ set: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/sets/:set/:cardLocalId',
    tbValidator('param', Type.Object({ set: Type.String(), cardLocalId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
