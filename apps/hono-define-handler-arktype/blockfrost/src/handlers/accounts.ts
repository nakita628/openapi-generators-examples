import { Hono } from 'hono'
import {
  getAccountsStakeAddressHandler,
  getAccountsStakeAddressRewardsHandler,
  getAccountsStakeAddressHistoryHandler,
  getAccountsStakeAddressDelegationsHandler,
  getAccountsStakeAddressRegistrationsHandler,
  getAccountsStakeAddressWithdrawalsHandler,
  getAccountsStakeAddressMirsHandler,
  getAccountsStakeAddressAddressesHandler,
  getAccountsStakeAddressAddressesAssetsHandler,
  getAccountsStakeAddressAddressesTotalHandler,
  getAccountsStakeAddressUtxosHandler,
  getAccountsStakeAddressTransactionsHandler,
} from '../routes'

export const accountsHandler = new Hono()
  .get(
    '/accounts/:stake_address',
    getAccountsStakeAddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:stake_address/rewards',
    getAccountsStakeAddressRewardsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:stake_address/history',
    getAccountsStakeAddressHistoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:stake_address/delegations',
    getAccountsStakeAddressDelegationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:stake_address/registrations',
    getAccountsStakeAddressRegistrationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:stake_address/withdrawals',
    getAccountsStakeAddressWithdrawalsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:stake_address/mirs',
    getAccountsStakeAddressMirsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:stake_address/addresses',
    getAccountsStakeAddressAddressesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:stake_address/addresses/assets',
    getAccountsStakeAddressAddressesAssetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:stake_address/addresses/total',
    getAccountsStakeAddressAddressesTotalHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:stake_address/utxos',
    getAccountsStakeAddressUtxosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:stake_address/transactions',
    getAccountsStakeAddressTransactionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
