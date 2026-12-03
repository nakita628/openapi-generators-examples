import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const cardsHandler = new Hono()
  .get('/cards', (c) => { throw new Error('Not implemented') })
  .get('/cards/:cardId', tbValidator('param', Type.Object({ cardId: Type.String() })), (c) => { throw new Error('Not implemented') })
