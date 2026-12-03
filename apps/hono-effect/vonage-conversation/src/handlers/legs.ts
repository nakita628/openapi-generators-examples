import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const legsHandler = new Hono()
  .get('/legs', (c) => { throw new Error('Not implemented') })
  .delete(
    '/legs/:leg_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ leg_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
