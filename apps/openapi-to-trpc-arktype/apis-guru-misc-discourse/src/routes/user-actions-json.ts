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
            acting_avatar_template: 'string',
            acting_name: 'string | null',
            acting_user_id: 'number.integer',
            acting_username: 'string',
            action_code: 'string | null',
            action_type: 'number.integer',
            archived: 'boolean',
            avatar_template: 'string',
            category_id: 'number.integer',
            closed: 'boolean',
            created_at: 'string',
            deleted: 'boolean',
            excerpt: 'string',
            hidden: 'string | null',
            name: 'string | null',
            post_id: 'string | null',
            post_number: 'number.integer',
            post_type: 'string | null',
            slug: 'string',
            target_name: 'string | null',
            target_user_id: 'number.integer',
            target_username: 'string',
            title: 'string',
            topic_id: 'number.integer',
            user_id: 'number.integer',
            username: 'string',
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
