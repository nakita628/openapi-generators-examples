import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  NotFoundResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const documentsExportHandler = new Hono().post(
  '/documents.export',
  describeRoute({
    tags: ['Documents'],
    summary: 'Export a document.',
    description:
      'Export a document in Markdown, HTML, PDF, or TextBundle format. The response format is determined by the Accept header (`text/markdown`, `text/html`, `application/pdf`, or `application/x-textbundle`). Optionally include child documents in the export as a zip file.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  data: v.pipe(
                    v.string(),
                    v.description('The document content in Markdown formatting'),
                  ),
                }),
              ),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'documentsExport',
  }),
  validator(
    'json',
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
      ),
      paperSize: v.optional(
        v.pipe(v.string(), v.description('Paper size for PDF export (e.g., "A4", "Letter")')),
      ),
      signedUrls: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'How long signed URLs should remain valid for attachment links (in seconds)',
          ),
        ),
      ),
      includeChildDocuments: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether to include child documents in the export. Using this option will always return a zip file.',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
