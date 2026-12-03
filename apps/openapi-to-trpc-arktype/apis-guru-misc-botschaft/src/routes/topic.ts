import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const topicRouter = t.router({
  getTopicTopicName: t.procedure
    .input(type({ topic_name: 'string', 'message?': 'string', 'base64_message?': 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
