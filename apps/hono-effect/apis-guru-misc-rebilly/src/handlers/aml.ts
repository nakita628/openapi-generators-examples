import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ResourceIdSchema } from '../components'

export const amlHandler = new Hono().get(
  '/aml',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        firstName: Schema.String,
        lastName: Schema.String,
        dob: Schema.optionalKey(Schema.String),
        country: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
