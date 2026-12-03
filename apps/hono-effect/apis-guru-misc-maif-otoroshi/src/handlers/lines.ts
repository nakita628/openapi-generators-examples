import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const linesHandler = new Hono()
  .get('/lines', (c) => { throw new Error('Not implemented') })
  .get(
    '/lines/:line/services',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ line: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
