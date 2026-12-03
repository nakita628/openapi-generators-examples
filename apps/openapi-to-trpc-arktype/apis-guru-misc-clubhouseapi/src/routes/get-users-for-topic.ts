import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const getUsersForTopicRouter = t.router({
  getGetUsersForTopic: t.procedure
    .input(
      type({
        'topic_id?': 'number.integer',
        'page_size?': 'number.integer',
        'page?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
