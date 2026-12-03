import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const webhookInstancesHandler = new Hono()
  .get('/webhook_instances/', (c) => { throw new Error('Not implemented') })
  .delete(
    '/webhook_instances/:guid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ guid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
