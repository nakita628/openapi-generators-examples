import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const cardsHandler = new Hono()
  .get('/cards', (c) => { throw new Error('Not implemented') })
  .get('/cards/:cardId', sValidator('param', z.object({ cardId: z.string() })), (c) => { throw new Error('Not implemented') })
