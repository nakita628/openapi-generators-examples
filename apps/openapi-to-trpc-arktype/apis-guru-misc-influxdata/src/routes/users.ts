import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UserResponseSchema, UserSchema, UsersSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      type({
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'after?': 'string',
        'name?': 'string',
        'id?': 'string',
      }),
    )
    .output(UsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(UserSchema)
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserID: t.procedure
    .input(type({ userID: 'string' }))
    .output(UserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserID: t.procedure.input(type({ userID: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUsersUserID: t.procedure
    .input(
      type({
        userID: 'string',
        'id?': 'string',
        name: 'string',
        'oauthID?': 'string',
        'status?': type("'active' | 'inactive'").describe('If inactive the user is inactive.'),
      }),
    )
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIDPassword: t.procedure
    .input(type({ userID: 'string', password: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
