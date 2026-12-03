import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const jobsHandler = new Hono()
  .get('/jobs/export', (c) => { throw new Error('Not implemented') })
  .get(
    '/jobs/export/:export_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ export_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
