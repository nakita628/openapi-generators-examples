import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  UserDutyInfoSchema,
  UserImageSchema,
  UserInfoSchema,
  UserSetupProgressSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure.output(type(UserInfoSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersUserId: t.procedure
    .input(type({ userId: 'string' }))
    .output(UserInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdChangePassword: t.procedure
    .input(
      type({
        userId: 'string',
        'currentPassword?': 'string | null',
        'newPassword?': 'string | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdCheckPermissions: t.procedure
    .input(type({ userId: 'string', 'teamId?': 'string', 'items?': 'string[] | null' }))
    .output(UserImageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdDutyStatus: t.procedure
    .input(type({ userId: 'string' }))
    .output(UserDutyInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdImage: t.procedure
    .input(
      type({
        userId: 'string',
        'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(UserImageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdImage: t.procedure.input(type({ userId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putUsersUserIdProfile: t.procedure
    .input(type({ userId: 'string', 'name?': 'string | null' }))
    .output(UserInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdPunchIn: t.procedure
    .input(type({ userId: 'string' }))
    .output(UserDutyInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdPunchInAsManager: t.procedure
    .input(type({ userId: 'string' }))
    .output(UserDutyInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdPunchOut: t.procedure
    .input(type({ userId: 'string' }))
    .output(UserDutyInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdSetupProgress: t.procedure
    .input(type({ userId: 'string' }))
    .output(UserSetupProgressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
