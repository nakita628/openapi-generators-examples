import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const searchJsonRouter = t.router({
  getSearchJson: t.procedure
    .input(type({ 'q?': 'string', 'page?': 'number.integer' }))
    .output(
      type({
        posts: 'unknown[]',
        users: 'unknown[]',
        categories: 'unknown[]',
        tags: type(type({ id: 'number.integer', name: 'string', slug: 'string' })).array(),
        groups: 'unknown[]',
        grouped_search_result: type({
          more_posts: 'string | null',
          more_users: 'string | null',
          more_categories: 'string | null',
          term: 'string',
          search_log_id: 'number.integer',
          more_full_page_results: 'string | null',
          can_create_topic: 'boolean',
          error: 'string | null',
          'extra?': type({ 'categories?': 'unknown[] | null' }),
          post_ids: 'unknown[]',
          user_ids: 'unknown[]',
          category_ids: 'unknown[]',
          tag_ids: 'unknown[]',
          group_ids: 'unknown[]',
          '+': 'reject',
        }),
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
