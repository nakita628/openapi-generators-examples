import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const cardHandler = new Hono()
  .get('/card', (c) => { throw new Error('Not implemented') })
  .post('/card', (c) => { throw new Error('Not implemented') })
  .put('/card/:card_id', tbValidator('param', Type.Object({ card_id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/card/:card_id',
    tbValidator('param', Type.Object({ card_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
