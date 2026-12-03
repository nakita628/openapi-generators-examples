import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const cardsHandler = new Hono()
  .get('/cards', (c) => { throw new Error('Not implemented') })
  .get('/cards/:cardId', sValidator('param', v.object({ cardId: v.string() })), (c) => { throw new Error('Not implemented') })
