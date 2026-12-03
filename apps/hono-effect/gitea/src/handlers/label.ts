import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const labelHandler = new Hono()
  .get('/label/templates', (c) => { throw new Error('Not implemented') })
  .get(
    '/label/templates/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
