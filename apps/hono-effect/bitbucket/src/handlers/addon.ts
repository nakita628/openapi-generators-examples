import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const addonHandler = new Hono()
  .put('/addon', (c) => { throw new Error('Not implemented') })
  .delete('/addon', (c) => { throw new Error('Not implemented') })
  .get(
    '/addon/:addon_key/client-key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ addon_key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
