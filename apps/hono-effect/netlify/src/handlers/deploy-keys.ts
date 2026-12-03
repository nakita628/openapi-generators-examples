import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const deployKeysHandler = new Hono()
  .get('/deploy_keys', (c) => { throw new Error('Not implemented') })
  .post('/deploy_keys', (c) => { throw new Error('Not implemented') })
  .get(
    '/deploy_keys/:key_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/deploy_keys/:key_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
