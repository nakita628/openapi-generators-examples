import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const emailsRouter = t.router({
  postEmailsUnsubscribe: t.procedure
    .input(type({ 'email?': 'string', 'token?': 'string' }))
    .output(type({ message: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailsUnsubscribeResubscribe: t.procedure
    .input(type({ 'email?': 'string', 'token?': 'string' }))
    .output(
      type({ status: "'resubscribed' | 'already-subscribed' | 'blocked' | 'unknown' | 'invalid'" }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
