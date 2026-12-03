import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const providersHandler = new Hono()
  .get('/providers', (c) => { throw new Error('Not implemented') })
  .get(
    '/providers/:provider',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ provider: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/providers/:provider/templates',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ provider: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
