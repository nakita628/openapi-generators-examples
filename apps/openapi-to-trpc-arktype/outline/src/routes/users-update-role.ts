import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PolicySchema, UserRoleSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const usersUpdateRoleRouter = t.router({
  postUsersUpdateRole: t.procedure
    .input(
      type({
        id: type('string.uuid').describe('Unique identifier for the user.'),
        role: UserRoleSchema,
      }),
    )
    .output(type({ 'data?': UserSchema, 'policies?': type(PolicySchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
