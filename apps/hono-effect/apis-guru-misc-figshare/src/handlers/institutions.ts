import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const institutionsHandler = new Hono().get(
  '/institutions/:institution_string_id/articles/filter-by',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ institution_string_id: Schema.String })),
  ),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ resource_id: Schema.String, filename: Schema.String }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
