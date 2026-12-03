import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const seriesHandler = new Hono()
  .get('/series', (c) => { throw new Error('Not implemented') })
  .get(
    '/series/:serie',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serie: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
