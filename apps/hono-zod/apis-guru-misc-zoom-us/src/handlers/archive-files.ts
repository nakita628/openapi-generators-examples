import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const archiveFilesHandler = new Hono().get(
  '/archive_files',
  sValidator(
    'query',
    z.object({
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(300),
        )
        .default(30)
        .exactOptional(),
      next_page_token: z.string().exactOptional(),
      from: z.string().exactOptional(),
      to: z.string().exactOptional(),
      query_data_type: z
        .enum(['meeting_start_time', 'archive_complete_time'])
        .default('meeting_start_time')
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
