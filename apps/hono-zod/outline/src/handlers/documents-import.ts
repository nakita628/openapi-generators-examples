import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const documentsImportHandler = new Hono().post(
  '/documents.import',
  sValidator(
    'form',
    z.object({
      file: z
        .object({})
        .meta({
          description:
            'Plain text, markdown, docx, pdf, csv, tsv, html, mhtml (or mht) web pages, eml email messages, and textbundle/textpack bundles are supported.',
        }),
      collectionId: z
        .string()
        .nullable()
        .meta({
          description:
            "Identifier for the collection to import into. One of collectionId or parentDocumentId is required. Pass the literal string `personal` to import into the authenticated user's personal collection.",
        })
        .exactOptional(),
      parentDocumentId: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Identifier for the parent document to import under. One of collectionId or parentDocumentId is required.',
        })
        .exactOptional(),
      publish: z
        .stringbool()
        .meta({ description: 'Whether to publish the imported document' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
