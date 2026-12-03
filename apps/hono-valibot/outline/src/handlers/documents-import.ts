import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const documentsImportHandler = new Hono().post(
  '/documents.import',
  sValidator(
    'form',
    v.object({
      file: v.pipe(
        v.object({}),
        v.description(
          'Plain text, markdown, docx, pdf, csv, tsv, html, mhtml (or mht) web pages, eml email messages, and textbundle/textpack bundles are supported.',
        ),
      ),
      collectionId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            "Identifier for the collection to import into. One of collectionId or parentDocumentId is required. Pass the literal string `personal` to import into the authenticated user's personal collection.",
          ),
        ),
      ),
      parentDocumentId: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Identifier for the parent document to import under. One of collectionId or parentDocumentId is required.',
          ),
        ),
      ),
      publish: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Whether to publish the imported document'),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
