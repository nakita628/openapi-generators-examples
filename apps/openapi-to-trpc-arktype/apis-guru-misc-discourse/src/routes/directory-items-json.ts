import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const directoryItemsJsonRouter = t.router({
  getDirectoryItemsJson: t.procedure
    .input(
      type({
        period: "'daily' | 'weekly' | 'monthly' | 'quarterly' | 'yearly' | 'all'",
        order:
          "'likes_received' | 'likes_given' | 'topic_count' | 'post_count' | 'topics_entered' | 'posts_read' | 'days_visited'",
        'asc?': "'true'",
        'page?': 'number.integer',
      }),
    )
    .output(
      type({
        directory_items: type(
          type({
            days_visited: 'number.integer',
            id: 'number.integer',
            likes_given: 'number.integer',
            likes_received: 'number.integer',
            post_count: 'number.integer',
            posts_read: 'number.integer',
            topic_count: 'number.integer',
            topics_entered: 'number.integer',
            user: type({
              avatar_template: 'string',
              id: 'number.integer',
              name: 'string | null',
              title: 'string | null',
              username: 'string',
              '+': 'reject',
            }),
            '+': 'reject',
          }),
        ).array(),
        meta: type({
          last_updated_at: 'string | null',
          load_more_directory_items: 'string',
          total_rows_directory_items: 'number.integer',
          '+': 'reject',
        }),
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
