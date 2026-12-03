import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const suffixesHandler = new Hono()
  .get('/suffixes', (c) => { throw new Error('Not implemented') })
  .get(
    '/suffixes/:suffix',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ suffix: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
