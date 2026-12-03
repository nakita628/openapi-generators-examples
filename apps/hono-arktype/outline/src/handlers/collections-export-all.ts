import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const collectionsExportAllHandler = new Hono().post(
  '/collections.export_all',
  sValidator(
    'json',
    type({
      'format?': "'outline-markdown' | 'json' | 'html' | 'okf'",
      'includeAttachments?': type('boolean').describe(
        'Whether to include attachments in the export.',
      ),
      'includePrivate?': type('boolean').describe(
        'Whether to include private collections in the export.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
