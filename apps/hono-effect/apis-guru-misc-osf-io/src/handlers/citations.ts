import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const citationsHandler = new Hono()
  .get('/citations/styles/', (c) => { throw new Error('Not implemented') })
  .get(
    '/citations/styles/:style_id/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ style_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
