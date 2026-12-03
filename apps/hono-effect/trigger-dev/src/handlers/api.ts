import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { EventRequestSchema, CreateBatchRequestSchema } from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/v1/events',
    sValidator('json', Schema.toStandardSchemaV1(EventRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/batches',
    sValidator('json', Schema.toStandardSchemaV1(CreateBatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/batches/:batchId/items',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ batchId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
