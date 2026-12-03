import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const setsHandler = new Hono()
  .get('/sets', (c) => { throw new Error('Not implemented') })
  .get(
    '/sets/:set',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ set: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sets/:set/:cardLocalId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ set: Schema.String, cardLocalId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
