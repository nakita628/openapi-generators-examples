import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const collectionsExportAllHandler = new Hono().post(
  '/collections.export_all',
  sValidator(
    'json',
    z.object({
      format: z.enum(['outline-markdown', 'json', 'html', 'okf']).exactOptional(),
      includeAttachments: z
        .boolean()
        .default(true)
        .meta({ description: 'Whether to include attachments in the export.' })
        .exactOptional(),
      includePrivate: z
        .boolean()
        .default(true)
        .meta({ description: 'Whether to include private collections in the export.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
