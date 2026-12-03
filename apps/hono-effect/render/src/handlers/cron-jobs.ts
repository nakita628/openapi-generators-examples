import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const cronJobsHandler = new Hono()
  .post(
    '/cron-jobs/:cronJobId/runs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ cronJobId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/cron-jobs/:cronJobId/runs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ cronJobId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
