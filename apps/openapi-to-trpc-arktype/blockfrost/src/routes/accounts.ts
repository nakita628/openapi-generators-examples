import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountAddressesAssetsSchema,
  AccountAddressesContentSchema,
  AccountAddressesTotalSchema,
  AccountContentSchema,
  AccountDelegationContentSchema,
  AccountHistoryContentSchema,
  AccountMirContentSchema,
  AccountRegistrationContentSchema,
  AccountRewardContentSchema,
  AccountTransactionsContentSchema,
  AccountUtxoContentSchema,
  AccountWithdrawalContentSchema,
} from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccountsStakeAddress: t.procedure
    .input(type({ stake_address: 'string' }))
    .output(AccountContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsStakeAddressRewards: t.procedure
    .input(
      type({
        stake_address: 'string',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(AccountRewardContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsStakeAddressHistory: t.procedure
    .input(
      type({
        stake_address: 'string',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(AccountHistoryContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsStakeAddressDelegations: t.procedure
    .input(
      type({
        stake_address: 'string',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(AccountDelegationContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsStakeAddressRegistrations: t.procedure
    .input(
      type({
        stake_address: 'string',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(AccountRegistrationContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsStakeAddressWithdrawals: t.procedure
    .input(
      type({
        stake_address: 'string',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(AccountWithdrawalContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsStakeAddressMirs: t.procedure
    .input(
      type({
        stake_address: 'string',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(AccountMirContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsStakeAddressAddresses: t.procedure
    .input(
      type({
        stake_address: 'string',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(AccountAddressesContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsStakeAddressAddressesAssets: t.procedure
    .input(
      type({
        stake_address: 'string',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(AccountAddressesAssetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsStakeAddressAddressesTotal: t.procedure
    .input(type({ stake_address: 'string' }))
    .output(AccountAddressesTotalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsStakeAddressUtxos: t.procedure
    .input(
      type({
        stake_address: 'string',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(AccountUtxoContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsStakeAddressTransactions: t.procedure
    .input(
      type({
        stake_address: 'string',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
        'from?': 'string',
        'to?': 'string',
      }),
    )
    .output(AccountTransactionsContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
