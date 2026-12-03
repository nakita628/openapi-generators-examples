import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const provisioningjobsHandler = new Hono().get(
  '/provisioningjobs/:jobId',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String }))),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String.check(Schema.isUUID()) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
