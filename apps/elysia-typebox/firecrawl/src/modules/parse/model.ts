import { t, type UnwrapSchema } from 'elysia'
import { ParseOptionsSchema } from '../../components/schemas'

export const ParseModel = {
  parseFileBody: t.Form({
    file: t.File({
      description:
        'The file bytes to parse. Supported extensions: .html, .htm, .xhtml, .pdf, .docx, .doc, .docm, .odt, .ods, .odp, .rtf, .xlsx, .xls, .xlsm, .xlsb, .pptx, .ppt, .pptm, .epub, .csv.',
    }),
    options: t.Optional(ParseOptionsSchema),
  }),
  parseFileResponse400: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    code: t.Optional(t.String({ example: 'BAD_REQUEST' })),
    error: t.Optional(t.String({ example: 'Invalid multipart form-data request.' })),
  }),
  parseFileResponse402: t.Object({
    error: t.Optional(t.String({ example: 'Payment required to access this resource.' })),
  }),
  parseFileResponse429: t.Object({
    error: t.Optional(
      t.String({ example: 'Request rate limit exceeded. Please wait and try again later.' }),
    ),
  }),
  parseFileResponse500: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    code: t.Optional(t.String({ example: 'UNKNOWN_ERROR' })),
    error: t.Optional(t.String({ example: 'An unexpected error occurred on the server.' })),
  }),
  getParseFormatsResponse200: t.Object({
    success: t.Optional(t.Boolean({ example: true })),
    data: t.Optional(
      t.Object({
        formats: t.Optional(
          t.Array(
            t.Object({
              format: t.Optional(
                t.String({
                  example: 'docx',
                  description: 'Short name of the format, the canonical extension without the dot.',
                }),
              ),
              kind: t.Optional(
                t.UnionEnum(['document', 'image'], {
                  example: 'document',
                  description: "Whether the format is parsed as a document or OCR'd as an image.",
                  default: undefined,
                }),
              ),
              extensions: t.Optional(
                t.Array(t.String(), {
                  example: ['.docx'],
                  description: 'File extensions accepted for this format, canonical first.',
                }),
              ),
              mimeTypes: t.Optional(
                t.Array(t.String(), {
                  example: [
                    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                  ],
                  description: 'MIME types accepted for this format.',
                }),
              ),
              available: t.Optional(
                t.Boolean({
                  example: true,
                  description:
                    'Whether `/parse` accepts this format for your requests right now. Always `true` for documents; image formats are `false` where image OCR is not enabled.',
                }),
              ),
            }),
          ),
        ),
      }),
    ),
  }),
  getParseFormatsResponse401: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'Unauthorized: Invalid token' })),
  }),
} as const

export type ParseModel = { [k in keyof typeof ParseModel]: UnwrapSchema<(typeof ParseModel)[k]> }
