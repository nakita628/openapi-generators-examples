import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const quotaHandler = new Hono()
  .get(
    '/quota/:entity',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ entity: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/quota', (c) => { throw new Error('Not implemented') })
