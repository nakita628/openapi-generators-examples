import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SecretSchema } from '../components'

export const secretsHandler = new Hono()
  .get('/secrets', (c) => { throw new Error('Not implemented') })
  .post('/secrets', sValidator('json', Schema.toStandardSchemaV1(SecretSchema)), (c) => { throw new Error('Not implemented') })
  .get('/secrets/find_by_labels', (c) => { throw new Error('Not implemented') })
  .get(
    '/secrets/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/secrets/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(SecretSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/secrets/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/secrets/:id/decrypt',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
