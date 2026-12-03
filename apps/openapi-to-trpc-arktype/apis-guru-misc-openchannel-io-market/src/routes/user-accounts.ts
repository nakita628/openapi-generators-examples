import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const userAccountsRouter = t.router({
  getUserAccounts: t.procedure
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
  getUserAccountsUserAccountId: t.procedure.input(type({ userAccountId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUserAccountsUserAccountId: t.procedure
    .input(
      type({
        userAccountId: 'string',
        userId: 'string',
        'email?': 'string',
        'name?': 'string',
        'customData?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserAccountsUserAccountId: t.procedure
    .input(type({ userAccountId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserAccountsUserAccountId: t.procedure
    .input(
      type({
        userAccountId: 'string',
        userId: 'string',
        'email?': 'string',
        'name?': 'string',
        'customData?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
