import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const infoHandler = new Hono()
  .get('/info', (c) => { throw new Error('Not implemented') })
  .get(
    '/info/:entry',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ entry: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
