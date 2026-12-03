import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const checkCodeRouter = t.router({
  postCheckCode: t.procedure
    .input(type({ 'code?': 'string', 'email?': 'string' }))
    .output(type({ 'message?': 'string', 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
