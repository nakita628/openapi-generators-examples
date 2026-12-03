import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const licensesHandler = new Hono()
  .get('/licenses', (c) => { throw new Error('Not implemented') })
  .get(
    '/licenses/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
