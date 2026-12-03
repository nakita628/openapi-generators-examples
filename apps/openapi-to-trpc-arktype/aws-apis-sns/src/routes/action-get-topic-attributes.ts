import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetTopicAttributesRouter = t.router({
  getActionGetTopicAttributes: t.procedure
    .input(type({ TopicArn: 'string', Action: "'GetTopicAttributes'", Version: "'2010-03-31'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetTopicAttributes: t.procedure
    .input(type({ Action: "'GetTopicAttributes'", Version: "'2010-03-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
