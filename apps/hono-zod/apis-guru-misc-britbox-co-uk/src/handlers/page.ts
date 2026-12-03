import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const pageHandler = new Hono().get(
  '/page',
  sValidator(
    'query',
    z.object({
      path: z.string(),
      list_page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(12)
        .exactOptional(),
      list_page_size_large: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(50)
        .exactOptional(),
      max_list_prefetch: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0).max(15),
        )
        .default(2)
        .exactOptional(),
      item_detail_expand: z.enum(['all', 'children', 'ancestors']).exactOptional(),
      item_detail_select_season: z.enum(['first', 'latest']).exactOptional(),
      text_entry_format: z.enum(['markdown', 'html']).default('markdown').exactOptional(),
      max_rating: z.string().exactOptional(),
      device: z.string().default('web_browser').exactOptional(),
      sub: z.string().exactOptional(),
      segments: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      ff: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
        )
        .exactOptional(),
      lang: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
