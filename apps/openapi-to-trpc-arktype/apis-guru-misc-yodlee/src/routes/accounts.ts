import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountHistoricalBalancesResponseSchema,
  AccountResponseSchema,
  CreateAccountRequestSchema,
  CreatedAccountResponseSchema,
  EvaluateAddressRequestSchema,
  EvaluateAddressResponseSchema,
  UpdateAccountInfoSchema,
} from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccounts: t.procedure
    .input(
      type({
        'accountId?': 'string',
        'container?': 'string',
        'include?': 'string',
        'providerAccountId?': 'string',
        'requestId?': 'string',
        'status?': 'string',
      }),
    )
    .output(AccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccounts: t.procedure
    .input(CreateAccountRequestSchema)
    .output(CreatedAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountsEvaluateAddress: t.procedure
    .input(EvaluateAddressRequestSchema)
    .output(EvaluateAddressResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsHistoricalBalances: t.procedure
    .input(
      type({
        'accountId?': 'string',
        'fromDate?': 'string',
        'includeCF?': 'boolean',
        'interval?': 'string',
        'skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'toDate?': 'string',
        'top?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(AccountHistoricalBalancesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsAccountId: t.procedure
    .input(
      type({
        accountId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include?': 'string',
      }),
    )
    .output(AccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsAccountId: t.procedure
    .input(
      type({
        accountId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        account: UpdateAccountInfoSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsAccountId: t.procedure
    .input(
      type({
        accountId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
