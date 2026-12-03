import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AccountBankDetailsItemsSchema, AccountSchema, AccountsSchema } from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccounts: t.procedure.output(AccountsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAccountsAccountId: t.procedure
    .input(type({ account_id: 'string.uuid' }))
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountIdBankDetails: t.procedure
    .input(type({ account_id: 'string.uuid' }))
    .output(AccountBankDetailsItemsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
