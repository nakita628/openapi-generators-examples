import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const usersResendInviteRouter = t.router({
  postUsersResendInvite: t.procedure
    .input(type({ id: type('string.uuid').describe('Identifier for the invited user.') }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
