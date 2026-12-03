import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({ 'data?': DocumentSchema, 'policies?': type(PolicySchema).array() }),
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
