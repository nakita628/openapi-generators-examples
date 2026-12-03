import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const archiveFilesHandler = new Hono().get(
  '/archive_files',
  sValidator(
    'query',
    v.object({
      page_size: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 300 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(300),
          ),
          '30',
        ),
        v.metadata({ default: 30 }),
      ),
      next_page_token: v.optional(v.string()),
      from: v.optional(v.string()),
      to: v.optional(v.string()),
      query_data_type: v.optional(
        v.picklist(['meeting_start_time', 'archive_complete_time']),
        'meeting_start_time',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
