import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IdSchema,
  PaginationCountSchema,
  PaginationLengthSchema,
  PaginationPageSchema,
  PaginationPageTotalSchema,
  UserEmailSchema,
  UserIsAdminSchema,
  UserNameSchema,
  UserSchema,
  UserTitleSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'length?': 'number.integer',
        'ordering?': 'string',
        'search?': 'string',
      }),
    )
    .output(
      type({
        'count?': PaginationCountSchema,
        'length?': PaginationLengthSchema,
        'page?': PaginationPageSchema,
        'page_total?': PaginationPageTotalSchema,
        'results?': type(UserSchema).array().describe('User objects'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(
      type({
        email: UserEmailSchema,
        'is_admin?': UserIsAdminSchema,
        name: UserNameSchema,
        'title?': UserTitleSchema,
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersId: t.procedure
    .input(type({ id: IdSchema }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersId: t.procedure
    .input(
      type({
        id: IdSchema,
        email: UserEmailSchema,
        'is_admin?': UserIsAdminSchema,
        name: UserNameSchema,
        'title?': UserTitleSchema,
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersId: t.procedure.input(type({ id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUsersId: t.procedure
    .input(
      type({
        id: IdSchema,
        email: UserEmailSchema,
        'is_admin?': UserIsAdminSchema,
        name: UserNameSchema,
        'title?': UserTitleSchema,
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
