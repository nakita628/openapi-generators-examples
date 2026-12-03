import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const collectionsExportHandler = new Hono().post(
  '/collections.export',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        format: Schema.optionalKey(Schema.Literals(['outline-markdown', 'json', 'html', 'okf'])),
        id: Schema.String.check(Schema.isUUID()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
