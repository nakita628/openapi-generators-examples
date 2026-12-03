import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const searchMessagesHandler = new Hono().get(
  '/search.messages',
  sValidator(
    'query',
    z.object({
      token: z.string(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      highlight: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      query: z.string(),
      sort: z.string().exactOptional(),
      sort_dir: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
