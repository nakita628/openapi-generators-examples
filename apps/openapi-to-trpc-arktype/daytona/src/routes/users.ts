import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AccountProviderSchema, CreateLinkedAccountSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersMe: t.procedure.output(UserSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersAccountProviders: t.procedure.output(type(AccountProviderSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersLinkedAccounts: t.procedure.input(CreateLinkedAccountSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteUsersLinkedAccountsProviderProviderUserId: t.procedure
    .input(type({ provider: 'string', providerUserId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMfaSmsEnroll: t.procedure.output(type('string')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
