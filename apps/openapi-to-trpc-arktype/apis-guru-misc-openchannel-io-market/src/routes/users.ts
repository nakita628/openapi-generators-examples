import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      type({
        'query?': 'string',
        'sort?': 'string',
        'pageNumber?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserId: t.procedure.input(type({ userId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersUserId: t.procedure
    .input(
      type({
        userId: 'string',
        'type?': 'string',
        'email?': 'string',
        'username?': 'string',
        'name?': 'string',
        'customData?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserId: t.procedure.input(type({ userId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUsersUserId: t.procedure
    .input(
      type({
        userId: 'string',
        'type?': 'string',
        'email?': 'string',
        'username?': 'string',
        'name?': 'string',
        'customData?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
