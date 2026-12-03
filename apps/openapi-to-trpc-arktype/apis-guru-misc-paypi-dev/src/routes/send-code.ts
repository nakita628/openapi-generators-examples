import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const sendCodeRouter = t.router({
  postSendCode: t.procedure
    .input(type({ 'email?': 'string' }))
    .output(type({ 'message?': 'boolean', 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
