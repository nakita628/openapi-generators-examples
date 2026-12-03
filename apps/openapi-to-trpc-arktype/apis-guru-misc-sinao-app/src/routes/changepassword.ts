import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const changepasswordRouter = t.router({
  postChangepassword: t.procedure
    .input(type({ forgotten_password_token: 'string', password: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
