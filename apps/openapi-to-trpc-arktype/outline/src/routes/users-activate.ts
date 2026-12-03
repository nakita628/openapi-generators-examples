import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PolicySchema, UserSchema } from '../components'

const t = initTRPC.create()

export const usersActivateRouter = t.router({
  postUsersActivate: t.procedure
    .input(type({ id: type('string.uuid').describe('Unique identifier for the user.') }))
    .output(type({ 'data?': UserSchema, 'policies?': type(PolicySchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
