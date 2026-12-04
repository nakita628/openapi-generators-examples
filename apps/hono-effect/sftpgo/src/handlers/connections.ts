import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const connectionsHandler = new Hono()
  .get('/connections', (c) => { throw new Error('Not implemented') })
  .delete(
    '/connections/:connectionID',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ connectionID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
