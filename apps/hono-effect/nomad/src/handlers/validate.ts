import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { JobValidateRequestSchema } from '../components'

export const validateHandler = new Hono().post(
  '/validate/job',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        region: Schema.optionalKey(Schema.String),
        namespace: Schema.optionalKey(Schema.String),
        idempotency_token: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'x-nomad-token': Schema.optionalKey(Schema.String) }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(JobValidateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
