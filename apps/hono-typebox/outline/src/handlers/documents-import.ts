import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const documentsImportHandler = new Hono().post(
  '/documents.import',
  tbValidator(
    'form',
    Type.Object({
      file: Type.Object(
        {},
        {
          description:
            'Plain text, markdown, docx, pdf, csv, tsv, html, mhtml (or mht) web pages, eml email messages, and textbundle/textpack bundles are supported.',
        },
      ),
      collectionId: Type.Optional(
        Type.Union([
          Type.String({
            description:
              "Identifier for the collection to import into. One of collectionId or parentDocumentId is required. Pass the literal string `personal` to import into the authenticated user's personal collection.",
          }),
          Type.Null(),
        ]),
      ),
      parentDocumentId: Type.Optional(
        Type.Union([
          Type.String({
            format: 'uuid',
            description:
              'Identifier for the parent document to import under. One of collectionId or parentDocumentId is required.',
          }),
          Type.Null(),
        ]),
      ),
      publish: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
