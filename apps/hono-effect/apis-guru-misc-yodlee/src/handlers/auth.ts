import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ApiKeyRequestSchema } from '../components'

export const authHandler = new Hono()
  .get('/auth/apiKey', (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/apiKey',
    sValidator('json', Schema.toStandardSchemaV1(ApiKeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/apiKey/:key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/token', (c) => { throw new Error('Not implemented') })
  .delete('/auth/token', (c) => { throw new Error('Not implemented') })
