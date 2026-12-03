import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const mediaHandler = new Hono()
  .post('/media', (c) => { throw new Error('Not implemented') })
  .get(
    '/media/:MediaId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ MediaId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/media/:MediaId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ MediaId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
