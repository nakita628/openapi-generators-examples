import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const userActionsJsonRouter = t.router({
  getUserActionsJson: t.procedure
    .input(type({ offset: 'number.integer', username: 'string', filter: 'string' }))
    .output(
      type({
        user_actions: type(
          type({
            excerpt: 'string',
            action_type: 'number.integer',
            created_at: 'string',
            avatar_template: 'string',
            acting_avatar_template: 'string',
            slug: 'string',
            topic_id: 'number.integer',
            target_user_id: 'number.integer',
            target_name: 'string | null',
            target_username: 'string',
            post_number: 'number.integer',
            post_id: 'string | null',
            username: 'string',
            name: 'string | null',
            user_id: 'number.integer',
            acting_username: 'string',
            acting_name: 'string | null',
            acting_user_id: 'number.integer',
            title: 'string',
            deleted: 'boolean',
            hidden: 'string | null',
            post_type: 'string | null',
            action_code: 'string | null',
            category_id: 'number.integer',
            closed: 'boolean',
            archived: 'boolean',
            '+': 'reject',
          }),
        ).array(),
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
