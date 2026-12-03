import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AccountTypeSchema } from '../components'

const t = initTRPC.create()

export const accountTypesRouter = t.router({
  getAccountTypes: t.procedure
    .input(type({ 'expand?': 'string' }))
    .output(
      type({
        accounttypes: type(AccountTypeSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountTypesIdAccountType: t.procedure
    .input(type({ id_account_type: 'number.integer', 'expand?': 'string' }))
    .output(AccountTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
