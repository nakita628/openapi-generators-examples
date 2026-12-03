import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const variantsHandler = new Hono()
  .get('/variants', (c) => { throw new Error('Not implemented') })
  .get(
    '/variants/:variant',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ variant: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
