import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionUnsubscribeRouter = t.router({
  getActionUnsubscribe: t.procedure
    .input(type({ SubscriptionArn: 'string', Action: "'Unsubscribe'", Version: "'2010-03-31'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUnsubscribe: t.procedure
    .input(type({ Action: "'Unsubscribe'", Version: "'2010-03-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
