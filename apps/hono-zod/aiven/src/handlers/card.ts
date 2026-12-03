import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const cardHandler = new Hono()
  .get('/card', (c) => { throw new Error('Not implemented') })
  .post('/card', (c) => { throw new Error('Not implemented') })
  .put('/card/:card_id', sValidator('param', z.object({ card_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/card/:card_id', sValidator('param', z.object({ card_id: z.string() })), (c) => { throw new Error('Not implemented') })
