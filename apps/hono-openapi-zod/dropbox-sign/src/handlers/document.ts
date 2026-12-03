import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DocumentFieldDetectionRequestSchema,
  DocumentFieldDetectionResponseSchema,
  ErrorResponseSchema,
} from '../components'

export const documentHandler = new Hono().post(
  '/document/detect_fields',
  describeRoute({
    tags: ['Document'],
    summary: 'Detect Document Fields',
    description:
      'Detects form fields in a PDF document using either PDF form annotations or Dropbox Sign text tags.',
    operationId: 'documentDetectFields',
    responses: {
      '200': {
        description: 'successful operation',
        headers: {
          'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
          'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
        },
        content: { 'application/json': { schema: resolver(DocumentFieldDetectionResponseSchema) } },
      },
      '4XX': {
        description: 'failed_operation',
        content: {
          'application/json': {
            schema: resolver(ErrorResponseSchema),
            examples: {
              '400_example': { $ref: '#/components/examples/Error400Response' },
              '401_example': { $ref: '#/components/examples/Error401Response' },
              '402_example': { $ref: '#/components/examples/Error402Response' },
              '403_example': { $ref: '#/components/examples/Error403Response' },
              '429_example': { $ref: '#/components/examples/Error429Response' },
              '422_example': { $ref: '#/components/examples/Error422Response' },
              '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
            },
          },
        },
      },
    },
    security: [{ api_key: [] }, { oauth2: ['request_signature', 'signature_request_access'] }],
  }),
  validator('json', DocumentFieldDetectionRequestSchema),
  validator(
    'form',
    z.object({
      file: z
        .file()
        .meta({
          description:
            'The PDF file to analyze.\n\nThis endpoint requires either `file` or `file_url`, but not both.',
        })
        .exactOptional(),
      file_url: z
        .url()
        .meta({
          description:
            'The URL of the PDF file to analyze.\n\nThis endpoint requires either `file` or `file_url`, but not both.',
        })
        .exactOptional(),
      detection_mode: z
        .union([
          z
            .string()
            .regex(/^annotations$/)
            .meta({ examples: ['annotations'] }),
          z
            .string()
            .regex(/^text_tags$/)
            .meta({ examples: ['text_tags'] }),
        ])
        .meta({
          description:
            'The field detection method to use. Set to `annotations` to detect PDF form annotations or `text_tags` to detect Dropbox Sign text tags.',
        }),
      page_range: z
        .string()
        .regex(/^(?:all|\d+(?:-\d+)?(?:,\d+(?:-\d+)?)*)$/)
        .meta({
          description:
            'The zero-based page indexes to analyze. Accepts `all`, individual pages, inclusive ranges, or comma-separated combinations, such as `0-2,5,7-9`. Defaults to `all`.',
          examples: ['0-2,5,7-9'],
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
