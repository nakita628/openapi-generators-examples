import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const directoryItemsJsonHandler = new Hono().get(
  '/directory_items.json',
  sValidator(
    'query',
    z.object({
      period: z.enum(['daily', 'weekly', 'monthly', 'quarterly', 'yearly', 'all']),
      order: z.enum([
        'likes_received',
        'likes_given',
        'topic_count',
        'post_count',
        'topics_entered',
        'posts_read',
        'days_visited',
      ]),
      asc: z.literal('true').exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
