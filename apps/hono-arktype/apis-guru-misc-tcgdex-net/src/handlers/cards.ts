import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const cardsHandler = new Hono()
  .get('/cards', (c) => { throw new Error('Not implemented') })
  .get('/cards/:cardId', sValidator('param', type({ cardId: 'string' })), (c) => { throw new Error('Not implemented') })
