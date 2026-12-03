import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const jobsHandler = new Hono()
  .post(
    '/jobs/:job-id/cancel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'job-id': Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jobs/:job_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
