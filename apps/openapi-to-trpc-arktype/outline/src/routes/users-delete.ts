import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const usersDeleteRouter = t.router({
  postUsersDelete: t.procedure
    .input(type({ id: type('string.uuid').describe('Unique identifier for the user.') }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
