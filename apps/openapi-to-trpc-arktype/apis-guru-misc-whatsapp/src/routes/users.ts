import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateUserRequestBodySchema,
  DetailedUserResponseSchema,
  LoginAdminRequestBodySchema,
  UserLoginResponseSchema,
  UserResponseSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  postUsers: t.procedure
    .input(CreateUserRequestBodySchema)
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersLogin: t.procedure
    .input(LoginAdminRequestBodySchema)
    .output(UserLoginResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersLogout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersUserUsername: t.procedure
    .input(type({ UserUsername: 'string' }))
    .output(DetailedUserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserUsername: t.procedure
    .input(type({ UserUsername: 'string', password: type('string').describe('password') }))
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserUsername: t.procedure
    .input(type({ UserUsername: 'string' }))
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
