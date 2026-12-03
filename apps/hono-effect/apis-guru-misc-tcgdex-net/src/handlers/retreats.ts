import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const retreatsHandler = new Hono()
  .get('/retreats', (c) => { throw new Error('Not implemented') })
  .get(
    '/retreats/:retreat',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ retreat: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
