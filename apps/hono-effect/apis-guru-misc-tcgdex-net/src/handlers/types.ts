import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const typesHandler = new Hono()
  .get('/types', (c) => { throw new Error('Not implemented') })
  .get(
    '/types/:type',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
