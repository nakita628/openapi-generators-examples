import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const contactsHandler = new Hono().get(
  '/contacts',
  sValidator(
    'query',
    z.object({
      search_key: z.string(),
      query_presence_status: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(25),
        )
        .default(1)
        .exactOptional(),
      next_page_token: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
