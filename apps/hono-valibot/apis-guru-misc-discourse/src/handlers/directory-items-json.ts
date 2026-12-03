import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const directoryItemsJsonHandler = new Hono().get(
  '/directory_items.json',
  sValidator(
    'query',
    v.object({
      period: v.picklist(['daily', 'weekly', 'monthly', 'quarterly', 'yearly', 'all']),
      order: v.picklist([
        'likes_received',
        'likes_given',
        'topic_count',
        'post_count',
        'topics_entered',
        'posts_read',
        'days_visited',
      ]),
      asc: v.optional(v.literal('true')),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
