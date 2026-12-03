import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionListTopicsRouter = t.router({
  getActionListTopics: t.procedure
    .input(type({ 'NextToken?': 'string', Action: "'ListTopics'", Version: "'2010-03-31'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListTopics: t.procedure
    .input(type({ 'NextToken?': 'string', Action: "'ListTopics'", Version: "'2010-03-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
