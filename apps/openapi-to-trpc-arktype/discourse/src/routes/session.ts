import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const sessionRouter = t.router({
  postSessionForgotPasswordJson: t.procedure
    .input(type({ login: 'string', '+': 'reject' }))
    .output(type({ success: 'string', user_found: 'boolean', '+': 'reject' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
