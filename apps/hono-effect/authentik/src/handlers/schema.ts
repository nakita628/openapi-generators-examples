import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { FormatEnumSchema, LangEnumSchema } from '../components'

export const schemaHandler = new Hono().get(
  '/schema/',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        format: Schema.optionalKey(FormatEnumSchema),
        lang: Schema.optionalKey(LangEnumSchema),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
