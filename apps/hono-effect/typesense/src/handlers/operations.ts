import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const operationsHandler = new Hono()
  .get('/operations/schema_changes', (c) => { throw new Error('Not implemented') })
  .post(
    '/operations/snapshot',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ snapshot_path: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/operations/vote', (c) => { throw new Error('Not implemented') })
  .post('/operations/cache/clear', (c) => { throw new Error('Not implemented') })
  .post('/operations/db/compact', (c) => { throw new Error('Not implemented') })
