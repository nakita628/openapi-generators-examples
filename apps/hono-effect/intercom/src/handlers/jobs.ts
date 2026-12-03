import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { IntercomVersionSchema } from '../components'

export const jobsHandler = new Hono().get(
  '/jobs/status/:job_id',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String }))),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
