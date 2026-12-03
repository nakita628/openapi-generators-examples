import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const getweatherzipcodeHandler = new Hono().get(
  '/getweatherzipcode',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ license: Schema.String, zip: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
