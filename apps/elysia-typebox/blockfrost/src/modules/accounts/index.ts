import { Elysia } from 'elysia'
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
} from '../../components/schemas'
import { AccountsModel } from './model'

export const accounts = new Elysia()
  .model({
    AccountAddressesAssets: AccountAddressesAssetsSchema,
    AccountAddressesContent: AccountAddressesContentSchema,
    AccountAddressesTotal: AccountAddressesTotalSchema,
    AccountContent: AccountContentSchema,
    AccountDelegationContent: AccountDelegationContentSchema,
    AccountHistoryContent: AccountHistoryContentSchema,
    AccountMirContent: AccountMirContentSchema,
    AccountRegistrationContent: AccountRegistrationContentSchema,
    AccountRewardContent: AccountRewardContentSchema,
    AccountTransactionsContent: AccountTransactionsContentSchema,
    AccountUtxoContent: AccountUtxoContentSchema,
    AccountWithdrawalContent: AccountWithdrawalContentSchema,
  })
  .get('/accounts/:stake_address', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountsByStake_addressParams,
    response: {
      200: 'AccountContent',
      400: AccountsModel.getAccountsByStake_addressResponse400,
      403: AccountsModel.getAccountsByStake_addressResponse403,
      404: AccountsModel.getAccountsByStake_addressResponse404,
      418: AccountsModel.getAccountsByStake_addressResponse418,
      429: AccountsModel.getAccountsByStake_addressResponse429,
      500: AccountsModel.getAccountsByStake_addressResponse500,
    },
    detail: {
      tags: ['Cardano » Accounts'],
      summary: 'Specific account address',
      description: 'Obtain information about a specific stake account.\n',
      operationId: 'getAccountsByStake_address',
    },
  })
  .get('/accounts/:stake_address/rewards', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountsByStake_addressRewardsParams,
    query: AccountsModel.getAccountsByStake_addressRewardsQuery,
    response: {
      200: 'AccountRewardContent',
      400: AccountsModel.getAccountsByStake_addressRewardsResponse400,
      403: AccountsModel.getAccountsByStake_addressRewardsResponse403,
      404: AccountsModel.getAccountsByStake_addressRewardsResponse404,
      418: AccountsModel.getAccountsByStake_addressRewardsResponse418,
      429: AccountsModel.getAccountsByStake_addressRewardsResponse429,
      500: AccountsModel.getAccountsByStake_addressRewardsResponse500,
    },
    detail: {
      tags: ['Cardano » Accounts'],
      summary: 'Account reward history',
      description: 'Obtain information about the reward history of a specific account.\n',
      operationId: 'getAccountsByStake_addressRewards',
    },
  })
  .get('/accounts/:stake_address/history', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountsByStake_addressHistoryParams,
    query: AccountsModel.getAccountsByStake_addressHistoryQuery,
    response: {
      200: 'AccountHistoryContent',
      400: AccountsModel.getAccountsByStake_addressHistoryResponse400,
      403: AccountsModel.getAccountsByStake_addressHistoryResponse403,
      404: AccountsModel.getAccountsByStake_addressHistoryResponse404,
      418: AccountsModel.getAccountsByStake_addressHistoryResponse418,
      429: AccountsModel.getAccountsByStake_addressHistoryResponse429,
      500: AccountsModel.getAccountsByStake_addressHistoryResponse500,
    },
    detail: {
      tags: ['Cardano » Accounts'],
      summary: 'Account history',
      description: 'Obtain information about the history of a specific account.\n',
      operationId: 'getAccountsByStake_addressHistory',
    },
  })
  .get('/accounts/:stake_address/delegations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountsByStake_addressDelegationsParams,
    query: AccountsModel.getAccountsByStake_addressDelegationsQuery,
    response: {
      200: 'AccountDelegationContent',
      400: AccountsModel.getAccountsByStake_addressDelegationsResponse400,
      403: AccountsModel.getAccountsByStake_addressDelegationsResponse403,
      404: AccountsModel.getAccountsByStake_addressDelegationsResponse404,
      418: AccountsModel.getAccountsByStake_addressDelegationsResponse418,
      429: AccountsModel.getAccountsByStake_addressDelegationsResponse429,
      500: AccountsModel.getAccountsByStake_addressDelegationsResponse500,
    },
    detail: {
      tags: ['Cardano » Accounts'],
      summary: 'Account delegation history',
      description: 'Obtain information about the delegation of a specific account.',
      operationId: 'getAccountsByStake_addressDelegations',
    },
  })
  .get('/accounts/:stake_address/registrations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountsByStake_addressRegistrationsParams,
    query: AccountsModel.getAccountsByStake_addressRegistrationsQuery,
    response: {
      200: 'AccountRegistrationContent',
      400: AccountsModel.getAccountsByStake_addressRegistrationsResponse400,
      403: AccountsModel.getAccountsByStake_addressRegistrationsResponse403,
      404: AccountsModel.getAccountsByStake_addressRegistrationsResponse404,
      418: AccountsModel.getAccountsByStake_addressRegistrationsResponse418,
      429: AccountsModel.getAccountsByStake_addressRegistrationsResponse429,
      500: AccountsModel.getAccountsByStake_addressRegistrationsResponse500,
    },
    detail: {
      tags: ['Cardano » Accounts'],
      summary: 'Account registration history',
      description:
        'Obtain information about the registrations and deregistrations of a specific account.\n',
      operationId: 'getAccountsByStake_addressRegistrations',
    },
  })
  .get('/accounts/:stake_address/withdrawals', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountsByStake_addressWithdrawalsParams,
    query: AccountsModel.getAccountsByStake_addressWithdrawalsQuery,
    response: {
      200: 'AccountWithdrawalContent',
      400: AccountsModel.getAccountsByStake_addressWithdrawalsResponse400,
      403: AccountsModel.getAccountsByStake_addressWithdrawalsResponse403,
      404: AccountsModel.getAccountsByStake_addressWithdrawalsResponse404,
      418: AccountsModel.getAccountsByStake_addressWithdrawalsResponse418,
      429: AccountsModel.getAccountsByStake_addressWithdrawalsResponse429,
      500: AccountsModel.getAccountsByStake_addressWithdrawalsResponse500,
    },
    detail: {
      tags: ['Cardano » Accounts'],
      summary: 'Account withdrawal history',
      description: 'Obtain information about the withdrawals of a specific account.\n',
      operationId: 'getAccountsByStake_addressWithdrawals',
    },
  })
  .get('/accounts/:stake_address/mirs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountsByStake_addressMirsParams,
    query: AccountsModel.getAccountsByStake_addressMirsQuery,
    response: {
      200: 'AccountMirContent',
      400: AccountsModel.getAccountsByStake_addressMirsResponse400,
      403: AccountsModel.getAccountsByStake_addressMirsResponse403,
      404: AccountsModel.getAccountsByStake_addressMirsResponse404,
      418: AccountsModel.getAccountsByStake_addressMirsResponse418,
      429: AccountsModel.getAccountsByStake_addressMirsResponse429,
      500: AccountsModel.getAccountsByStake_addressMirsResponse500,
    },
    detail: {
      tags: ['Cardano » Accounts'],
      summary: 'Account MIR history',
      description: 'Obtain information about the MIRs of a specific account.\n',
      operationId: 'getAccountsByStake_addressMirs',
    },
  })
  .get('/accounts/:stake_address/addresses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountsByStake_addressAddressesParams,
    query: AccountsModel.getAccountsByStake_addressAddressesQuery,
    response: {
      200: 'AccountAddressesContent',
      400: AccountsModel.getAccountsByStake_addressAddressesResponse400,
      403: AccountsModel.getAccountsByStake_addressAddressesResponse403,
      404: AccountsModel.getAccountsByStake_addressAddressesResponse404,
      418: AccountsModel.getAccountsByStake_addressAddressesResponse418,
      429: AccountsModel.getAccountsByStake_addressAddressesResponse429,
      500: AccountsModel.getAccountsByStake_addressAddressesResponse500,
    },
    detail: {
      tags: ['Cardano » Accounts'],
      summary: 'Account associated addresses',
      description:
        'Obtain information about the addresses of a specific account.\n<b>Be careful</b>, as an account could be part of a mangled address and does not necessarily mean the addresses are owned by user as the account.\n',
      operationId: 'getAccountsByStake_addressAddresses',
    },
  })
  .get('/accounts/:stake_address/addresses/assets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountsByStake_addressAddressesAssetsParams,
    query: AccountsModel.getAccountsByStake_addressAddressesAssetsQuery,
    response: {
      200: 'AccountAddressesAssets',
      400: AccountsModel.getAccountsByStake_addressAddressesAssetsResponse400,
      403: AccountsModel.getAccountsByStake_addressAddressesAssetsResponse403,
      404: AccountsModel.getAccountsByStake_addressAddressesAssetsResponse404,
      418: AccountsModel.getAccountsByStake_addressAddressesAssetsResponse418,
      429: AccountsModel.getAccountsByStake_addressAddressesAssetsResponse429,
      500: AccountsModel.getAccountsByStake_addressAddressesAssetsResponse500,
    },
    detail: {
      tags: ['Cardano » Accounts'],
      summary: 'Assets associated with the account addresses',
      description:
        'Obtain information about assets associated with addresses of a specific account.\n<b>Be careful</b>, as an account could be part of a mangled address and does not necessarily mean the addresses are owned by user as the account.\n',
      operationId: 'getAccountsByStake_addressAddressesAssets',
    },
  })
  .get('/accounts/:stake_address/addresses/total', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountsByStake_addressAddressesTotalParams,
    response: {
      200: 'AccountAddressesTotal',
      400: AccountsModel.getAccountsByStake_addressAddressesTotalResponse400,
      403: AccountsModel.getAccountsByStake_addressAddressesTotalResponse403,
      404: AccountsModel.getAccountsByStake_addressAddressesTotalResponse404,
      418: AccountsModel.getAccountsByStake_addressAddressesTotalResponse418,
      429: AccountsModel.getAccountsByStake_addressAddressesTotalResponse429,
      500: AccountsModel.getAccountsByStake_addressAddressesTotalResponse500,
    },
    detail: {
      tags: ['Cardano » Accounts'],
      summary: 'Detailed information about account associated addresses',
      description:
        'Obtain summed details about all addresses associated with a given account.\n<b>Be careful</b>, as an account could be part of a mangled address and does not necessarily mean the addresses are owned by user as the account.\n',
      operationId: 'getAccountsByStake_addressAddressesTotal',
    },
  })
  .get('/accounts/:stake_address/utxos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountsByStake_addressUtxosParams,
    query: AccountsModel.getAccountsByStake_addressUtxosQuery,
    response: {
      200: 'AccountUtxoContent',
      400: AccountsModel.getAccountsByStake_addressUtxosResponse400,
      403: AccountsModel.getAccountsByStake_addressUtxosResponse403,
      404: AccountsModel.getAccountsByStake_addressUtxosResponse404,
      418: AccountsModel.getAccountsByStake_addressUtxosResponse418,
      429: AccountsModel.getAccountsByStake_addressUtxosResponse429,
      500: AccountsModel.getAccountsByStake_addressUtxosResponse500,
    },
    detail: {
      tags: ['Cardano » Accounts'],
      summary: 'Account UTXOs',
      description: 'UTXOs associated with the account.\n',
      operationId: 'getAccountsByStake_addressUtxos',
    },
  })
  .get('/accounts/:stake_address/transactions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountsByStake_addressTransactionsParams,
    query: AccountsModel.getAccountsByStake_addressTransactionsQuery,
    response: {
      200: 'AccountTransactionsContent',
      400: AccountsModel.getAccountsByStake_addressTransactionsResponse400,
      403: AccountsModel.getAccountsByStake_addressTransactionsResponse403,
      404: AccountsModel.getAccountsByStake_addressTransactionsResponse404,
      418: AccountsModel.getAccountsByStake_addressTransactionsResponse418,
      429: AccountsModel.getAccountsByStake_addressTransactionsResponse429,
      500: AccountsModel.getAccountsByStake_addressTransactionsResponse500,
    },
    detail: {
      tags: ['Cardano » Accounts'],
      summary: 'Account transactions',
      description: 'Transactions associated with the stake address.',
      operationId: 'getAccountsByStake_addressTransactions',
    },
  })
