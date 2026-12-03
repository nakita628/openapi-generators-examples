import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DocumentSchema,
  PolicySchema,
  NotFoundResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const documentsImportHandler = new Hono().post(
  '/documents.import',
  describeRoute({
    tags: ['Documents'],
    summary: 'Import a file as a document',
    description:
      'This method allows you to create a new document by importing an existing file. By default a document is set to the collection root. If you want to create a nested/child document, you should pass parentDocumentId to set the parent document.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                data: DocumentSchema.exactOptional(),
                policies: z.array(PolicySchema).exactOptional(),
              }),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'documentsImport',
  }),
  validator(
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
