import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionListSubscriptionsRouter = t.router({
  getActionListSubscriptions: t.procedure
    .input(type({ 'NextToken?': 'string', Action: "'ListSubscriptions'", Version: "'2010-03-31'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListSubscriptions: t.procedure
    .input(type({ 'NextToken?': 'string', Action: "'ListSubscriptions'", Version: "'2010-03-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
