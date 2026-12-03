import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminConversationsSearchHandler = new Hono().get(
  '/admin.conversations.search',
  sValidator(
    'query',
    z.object({
      team_ids: z.string().exactOptional(),
      query: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      search_channel_types: z.string().exactOptional(),
      sort: z.string().exactOptional(),
      sort_dir: z.string().exactOptional(),
    }),
  ),
  sValidator('header', z.object({ token: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
