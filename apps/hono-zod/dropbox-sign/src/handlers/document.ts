import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DocumentFieldDetectionRequestSchema } from '../components'

export const documentHandler = new Hono().post(
  '/document/detect_fields',
  sValidator('json', DocumentFieldDetectionRequestSchema),
  sValidator(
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
