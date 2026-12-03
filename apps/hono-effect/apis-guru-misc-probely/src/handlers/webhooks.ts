import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { WebhookSchema, IdSchema } from '../components'

export const webhooksHandler = new Hono()
  .get('/webhooks/', (c) => { throw new Error('Not implemented') })
  .post('/webhooks/', sValidator('json', Schema.toStandardSchemaV1(WebhookSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/webhooks/:id/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:id/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(WebhookSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:id/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhooks/:id/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(WebhookSchema)),
    (c) => { throw new Error('Not implemented') },
  )
