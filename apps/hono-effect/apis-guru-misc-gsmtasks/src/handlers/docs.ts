import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const docsHandler = new Hono().get(
  '/docs/schema/',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        format: Schema.optionalKey(Schema.Literals(['json', 'yaml'])),
        lang: Schema.optionalKey(
          Schema.Literals(['de', 'en', 'es', 'et', 'fi', 'fr', 'it', 'lt', 'lv', 'pl', 'ru', 'sv']),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
