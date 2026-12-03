import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const scriptsHandler = new Hono().get(
  '/scripts/config',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['nango', 'openai'])) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
