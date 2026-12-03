import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const documentsImportHandler = new Hono().post(
  '/documents.import',
  sValidator(
    'form',
    type({
      file: type({}).describe(
        'Plain text, markdown, docx, pdf, csv, tsv, html, mhtml (or mht) web pages, eml email messages, and textbundle/textpack bundles are supported.',
      ),
      'collectionId?': type('string | null').describe(
        "Identifier for the collection to import into. One of collectionId or parentDocumentId is required. Pass the literal string `personal` to import into the authenticated user's personal collection.",
      ),
      'parentDocumentId?': type('string.uuid | null').describe(
        'Identifier for the parent document to import under. One of collectionId or parentDocumentId is required.',
      ),
      'publish?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether to publish the imported document'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
