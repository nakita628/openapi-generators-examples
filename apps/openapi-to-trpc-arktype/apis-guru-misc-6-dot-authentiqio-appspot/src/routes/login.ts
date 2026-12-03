import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const loginRouter = t.router({
  postLogin: t.procedure
    .input(type({ callback: 'string' }))
    .output(type({ 'status?': type('string').describe('sent') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
