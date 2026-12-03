import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const cardHandler = new Hono()
  .get('/card', (c) => { throw new Error('Not implemented') })
  .post('/card', (c) => { throw new Error('Not implemented') })
  .put('/card/:card_id', sValidator('param', v.object({ card_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/card/:card_id', sValidator('param', v.object({ card_id: v.string() })), (c) => { throw new Error('Not implemented') })
