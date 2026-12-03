import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const searchJsonRouter = t.router({
  getSearchJson: t.procedure
    .input(type({ 'q?': 'string', 'page?': 'number.integer' }))
    .output(
      type({
        categories: 'unknown[]',
        grouped_search_result: type({
          can_create_topic: 'boolean',
          category_ids: 'unknown[]',
          error: 'string | null',
          group_ids: 'unknown[]',
          more_categories: 'string | null',
          more_full_page_results: 'string | null',
          more_posts: 'string | null',
          more_users: 'string | null',
          post_ids: 'unknown[]',
          search_log_id: 'number.integer',
          tag_ids: 'unknown[]',
          term: 'string',
          user_ids: 'unknown[]',
          '+': 'reject',
        }),
        groups: 'unknown[]',
        posts: 'unknown[]',
        tags: 'unknown[]',
        users: 'unknown[]',
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
