import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AccountListSchema, AccountSchema, CreateAnAccountParametersSchema } from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccounts: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('Return the page of entries after this one.'),
        'limit?': type('number.integer >= 0').describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
        'entity_id?': type('string').describe(
          'Filter Accounts for those belonging to the specified Entity.',
        ),
        'status?': type("'open' | 'closed'").describe(
          'Filter Accounts for those with the specified status.',
        ),
      }),
    )
    .output(AccountListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccounts: t.procedure
    .input(CreateAnAccountParametersSchema)
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountId: t.procedure
    .input(
      type({ account_id: type('string').describe('The identifier of the Account to retrieve.') }),
    )
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountsAccountId: t.procedure
    .input(
      type({
        account_id: type('string').describe('The identifier of the Account to update.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe('The new name of the Account.'),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsAccountIdClose: t.procedure
    .input(type({ account_id: type('string').describe('The identifier of the Account to close.') }))
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
