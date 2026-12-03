import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const cardsHandler = new Hono()
  .get('/cards', (c) => { throw new Error('Not implemented') })
  .get(
    '/cards/:cardId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ cardId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
