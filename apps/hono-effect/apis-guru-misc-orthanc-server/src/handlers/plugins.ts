import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const pluginsHandler = new Hono()
  .get('/plugins', (c) => { throw new Error('Not implemented') })
  .get('/plugins/explorer.js', (c) => { throw new Error('Not implemented') })
  .get(
    '/plugins/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
