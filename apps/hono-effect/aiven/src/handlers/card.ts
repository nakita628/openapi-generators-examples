import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const cardHandler = new Hono()
  .get('/card', (c) => { throw new Error('Not implemented') })
  .post('/card', (c) => { throw new Error('Not implemented') })
  .put(
    '/card/:card_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ card_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/card/:card_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ card_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
