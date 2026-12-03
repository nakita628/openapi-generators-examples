import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  data: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The document content in Markdown formatting',
                    }),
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.annotate({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        }),
        paperSize: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Paper size for PDF export (e.g., "A4", "Letter")',
          }),
        ),
        signedUrls: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              'How long signed URLs should remain valid for attachment links (in seconds)',
          }),
        ),
        includeChildDocuments: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(false)),
        ).annotate({
          description:
            'Whether to include child documents in the export. Using this option will always return a zip file.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
