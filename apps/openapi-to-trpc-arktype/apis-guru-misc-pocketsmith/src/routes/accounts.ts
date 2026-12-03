import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AccountSchema, TransactionSchema } from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccountsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'currency_code?': type('string').describe('A new currency code for the account.'),
        'is_net_worth?': type('boolean').describe('Whether the account is a net worth account.'),
        'title?': type('string').describe('A new title for the account.'),
        'type?': type(
          "'bank' | 'credits' | 'cash' | 'loans' | 'mortgage' | 'stocks' | 'vehicle' | 'property' | 'insurance' | 'other_asset' | 'other_liability'",
        ).describe('The type of the account.'),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAccountsIdTransactions: t.procedure
    .input(
      type({
        id: 'number.integer',
        'start_date?': 'string',
        'end_date?': 'string',
        'updated_since?': 'string',
        'uncategorised?': 'number.integer',
        'type?': "'debit' | 'credit'",
        'needs_review?': 'number.integer',
        'search?': 'string',
        'page?': 'number.integer',
      }),
    )
    .output(type(TransactionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
