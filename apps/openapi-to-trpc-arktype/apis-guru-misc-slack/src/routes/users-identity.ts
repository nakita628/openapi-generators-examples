import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const usersIdentityRouter = t.router({
  getUsersIdentity: t.procedure
    .input(type({ 'token?': 'string' }))
    .output(type('unknown').describe('Schema for successful response from users.identity method'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
