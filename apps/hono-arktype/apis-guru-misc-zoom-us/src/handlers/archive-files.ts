import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const archiveFilesHandler = new Hono().get(
  '/archive_files',
  sValidator(
    'query',
    type({
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 300'),
      'next_page_token?': 'string',
      'from?': 'string',
      'to?': 'string',
      'query_data_type?': "'meeting_start_time' | 'archive_complete_time'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
