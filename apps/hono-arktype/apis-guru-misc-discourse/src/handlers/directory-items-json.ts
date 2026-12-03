import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const directoryItemsJsonHandler = new Hono().get(
  '/directory_items.json',
  sValidator(
    'query',
    type({
      period: "'daily' | 'weekly' | 'monthly' | 'quarterly' | 'yearly' | 'all'",
      order:
        "'likes_received' | 'likes_given' | 'topic_count' | 'post_count' | 'topics_entered' | 'posts_read' | 'days_visited'",
      'asc?': "'true'",
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
