import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ApiKeyParamSchema, FilterParamSchema } from '../components'

export const umprnHandler = new Hono().get(
  '/umprn/:umprn',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ umprn: Schema.String }))),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        api_key: Schema.optionalKey(ApiKeyParamSchema),
        filter: Schema.optionalKey(FilterParamSchema),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
