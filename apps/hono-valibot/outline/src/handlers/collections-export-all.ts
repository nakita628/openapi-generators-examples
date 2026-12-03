import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const collectionsExportAllHandler = new Hono().post(
  '/collections.export_all',
  sValidator(
    'json',
    v.object({
      format: v.optional(v.picklist(['outline-markdown', 'json', 'html', 'okf'])),
      includeAttachments: v.pipe(
        v.optional(v.boolean(), true),
        v.description('Whether to include attachments in the export.'),
      ),
      includePrivate: v.pipe(
        v.optional(v.boolean(), true),
        v.description('Whether to include private collections in the export.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
