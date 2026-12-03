import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersUsername: t.procedure
    .input(type({ username: 'string' }))
    .output(type({ 'id?': 'number.integer', 'firstname?': 'string', 'lastname?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUseridPhoto: t.procedure.input(type({ userid: 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
