import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AddTriggerRequestSchema } from '../components'

export const triggersHandler = new Hono()
  .get('/triggers', (c) => { throw new Error('Not implemented') })
  .post(
    '/triggers',
    sValidator('json', Schema.toStandardSchemaV1(AddTriggerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/triggers/:trigger',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ trigger: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AddTriggerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/triggers/:trigger',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ trigger: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
