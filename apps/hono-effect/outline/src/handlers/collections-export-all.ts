import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const collectionsExportAllHandler = new Hono().post(
  '/collections.export_all',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        format: Schema.optionalKey(Schema.Literals(['outline-markdown', 'json', 'html', 'okf'])),
        includeAttachments: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(true)),
        ).annotate({ description: 'Whether to include attachments in the export.' }),
        includePrivate: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(true)),
        ).annotate({ description: 'Whether to include private collections in the export.' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
