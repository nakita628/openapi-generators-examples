import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const documentsImportHandler = new Hono().post(
  '/documents.import',
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        file: Schema.Struct({}).annotate({
          description:
            'Plain text, markdown, docx, pdf, csv, tsv, html, mhtml (or mht) web pages, eml email messages, and textbundle/textpack bundles are supported.',
        }),
        collectionId: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              "Identifier for the collection to import into. One of collectionId or parentDocumentId is required. Pass the literal string `personal` to import into the authenticated user's personal collection.",
          }),
        ),
        parentDocumentId: Schema.optionalKey(
          Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
            description:
              'Identifier for the parent document to import under. One of collectionId or parentDocumentId is required.',
          }),
        ),
        publish: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({ description: 'Whether to publish the imported document' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
