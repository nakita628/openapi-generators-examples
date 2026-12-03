import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const usersRouter = t.router({
  putUsersPasswordResetTokenJson: t.procedure
    .input(type({ token: 'string', username: 'string', password: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
