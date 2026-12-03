import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  NotFoundResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              toStandardSchemaV1(
                Type.Object({
                  data: Type.Optional(
                    Type.String({ description: 'The document content in Markdown formatting' }),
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
    toStandardSchemaV1(
      Type.Object({
        id: Type.String({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        }),
        paperSize: Type.Optional(
          Type.String({ description: 'Paper size for PDF export (e.g., "A4", "Letter")' }),
        ),
        signedUrls: Type.Optional(
          Type.Number({
            description:
              'How long signed URLs should remain valid for attachment links (in seconds)',
          }),
        ),
        includeChildDocuments: Type.Optional(
          Type.Boolean({
            description:
              'Whether to include child documents in the export. Using this option will always return a zip file.',
            default: false,
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
