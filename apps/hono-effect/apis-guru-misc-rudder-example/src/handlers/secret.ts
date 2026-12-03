import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SecretsSchema } from '../components'

export const secretHandler = new Hono()
  .get('/secret/', (c) => { throw new Error('Not implemented') })
  .put('/secret/', sValidator('json', Schema.toStandardSchemaV1(SecretsSchema)), (c) => { throw new Error('Not implemented') })
  .post('/secret/', sValidator('json', Schema.toStandardSchemaV1(SecretsSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/secret/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/secret/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
