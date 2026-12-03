import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteTopicRouter = t.router({
  getActionDeleteTopic: t.procedure
    .input(type({ TopicArn: 'string', Action: "'DeleteTopic'", Version: "'2010-03-31'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTopic: t.procedure
    .input(type({ Action: "'DeleteTopic'", Version: "'2010-03-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
