import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountLogSchema,
  AccountSchema,
  AccountTypeSchema,
  AlertSchema,
  CategorySchema,
  ConnectionLogSchema,
  ConnectionSchema,
  ConnectionSourceSchema,
  ProfileSchema,
  TransactionInformationSchema,
  TransactionSchema,
  TransactionsClusterSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(type({ 'search?': 'string', 'expand?': 'string' }))
    .output(
      type({
        'total?': type('number').describe('total number of results'),
        users: type(UserSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUser: t.procedure
    .input(type({ id_user: 'string', 'expand?': 'string' }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUser: t.procedure
    .input(type({ id_user: 'string', 'expand?': 'string' }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserAccountTypes: t.procedure
    .input(type({ id_user: 'string', 'expand?': 'string' }))
    .output(
      type({
        accounttypes: type(AccountTypeSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserAccountTypesIdAccountType: t.procedure
    .input(type({ id_user: 'string', id_account_type: 'number.integer', 'expand?': 'string' }))
    .output(AccountTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserAccountsIdAccountCategories: t.procedure
    .input(type({ id_user: 'string', id_account: 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserAccountsIdAccountTransactionsclusters: t.procedure
    .input(type({ id_user: 'string', id_account: 'number.integer', 'expand?': 'string' }))
    .output(
      type({
        'total?': type('number').describe('total number of results'),
        transactionsclusters: type(TransactionsClusterSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserAccountsIdAccountTransactionsclusters: t.procedure
    .input(type({ id_user: 'string', id_account: 'number.integer', 'expand?': 'string' }))
    .output(TransactionsClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdUserAccountsIdAccountTransactionsclustersIdTransactionscluster: t.procedure
    .input(
      type({
        id_user: 'string',
        id_account: 'number.integer',
        id_transactionscluster: 'number.integer',
        'expand?': 'string',
      }),
    )
    .output(TransactionsClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUserAccountsIdAccountTransactionsclustersIdTransactionscluster: t.procedure
    .input(
      type({
        id_user: 'string',
        id_account: 'number.integer',
        id_transactionscluster: 'number.integer',
        'expand?': 'string',
      }),
    )
    .output(TransactionsClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserAlerts: t.procedure
    .input(type({ id_user: 'string', 'expand?': 'string' }))
    .output(
      type({
        alerts: type(AlertSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserCategories: t.procedure.input(type({ id_user: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersIdUserCategoriesFull: t.procedure
    .input(type({ id_user: 'string', 'expand?': 'string' }))
    .output(
      type({
        categorys: type(CategorySchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserCategoriesFull: t.procedure
    .input(type({ id_user: 'string', 'expand?': 'string' }))
    .output(CategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdUserCategoriesFullIdFull: t.procedure
    .input(type({ id_user: 'string', id_full: 'number.integer', 'expand?': 'string' }))
    .output(CategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUserCategoriesFullIdFull: t.procedure
    .input(type({ id_user: 'string', id_full: 'number.integer', 'expand?': 'string' }))
    .output(CategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConfig: t.procedure
    .input(type({ id_user: 'string' }))
    .output(type({ 'biapi.last_push': 'unknown' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserConfig: t.procedure.input(type({ id_user: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteUsersIdUserConfig: t.procedure.input(type({ id_user: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersIdUserConnections: t.procedure
    .input(type({ id_user: 'string', 'expand?': 'string' }))
    .output(
      type({
        connections: type(ConnectionSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserConnections: t.procedure
    .input(type({ id_user: 'string', 'source?': 'string', 'expand?': 'string' }))
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUserConnections: t.procedure
    .input(type({ id_user: 'string', 'expand?': 'string' }))
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdUserConnectionsIdConnection: t.procedure
    .input(
      type({
        id_user: 'string',
        id_connection: 'number.integer',
        'last_update?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'background?': 'boolean',
        'psu_requested?': 'boolean',
        'expand?': 'string',
      }),
    )
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserConnectionsIdConnection: t.procedure
    .input(
      type({
        id_user: 'string',
        id_connection: 'number.integer',
        'background?': 'boolean',
        'psu_requested?': 'boolean',
        'refresh_psd2_auth?': 'boolean',
        'expand?': 'string',
      }),
    )
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUserConnectionsIdConnection: t.procedure
    .input(type({ id_user: 'string', id_connection: 'number.integer', 'expand?': 'string' }))
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConnectionsIdConnectionAccounts: t.procedure
    .input(type({ id_user: 'string', id_connection: 'number.integer', 'expand?': 'string' }))
    .output(
      type({
        accounts: type(AccountSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdUserConnectionsIdConnectionAccounts: t.procedure
    .input(type({ id_user: 'string', id_connection: 'number.integer', 'expand?': 'string' }))
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserConnectionsIdConnectionAccounts: t.procedure
    .input(type({ id_user: 'string', id_connection: 'number.integer', 'expand?': 'string' }))
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUserConnectionsIdConnectionAccounts: t.procedure
    .input(type({ id_user: 'string', id_connection: 'number.integer', 'expand?': 'string' }))
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdUserConnectionsIdConnectionAccountsIdAccount: t.procedure
    .input(
      type({
        id_user: 'string',
        id_connection: 'number.integer',
        id_account: 'number.integer',
        'expand?': 'string',
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUserConnectionsIdConnectionAccountsIdAccount: t.procedure
    .input(
      type({
        id_user: 'string',
        id_connection: 'number.integer',
        id_account: 'number.integer',
        'expand?': 'string',
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountCategories: t.procedure
    .input(
      type({ id_user: 'string', id_connection: 'number.integer', id_account: 'number.integer' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountDelta: t.procedure
    .input(
      type({
        id_user: 'string',
        id_connection: 'number.integer',
        id_account: 'number.integer',
        'min_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'max_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'period?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountLogs: t.procedure
    .input(
      type({
        id_user: 'string',
        id_connection: 'number.integer',
        id_account: 'number.integer',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'min_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'max_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'expand?': 'string',
      }),
    )
    .output(
      type({
        accountlogs: type(AccountLogSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountSources: t.procedure
    .input(
      type({
        id_user: 'string',
        id_connection: 'number.integer',
        id_account: 'number.integer',
        'expand?': 'string',
      }),
    )
    .output(
      type({
        sources: type(ConnectionSourceSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactions: t.procedure
    .input(
      type({
        id_user: 'string',
        id_connection: 'number.integer',
        id_account: 'number.integer',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'min_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'max_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'income?': 'boolean',
        'deleted?': 'boolean',
        'all?': 'boolean',
        'last_update?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'wording?': 'string',
        'min_value?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'max_value?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'search?': 'string',
        'value?': 'string',
        'id_category?': 'number.integer',
        'expand?': 'string',
      }),
    )
    .output(
      type({
        'total?': type('number').describe('total number of results'),
        transactions: type(TransactionSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactions: t.procedure
    .input(
      type({
        id_user: 'string',
        id_connection: 'number.integer',
        id_account: 'number.integer',
        'expand?': 'string',
      }),
    )
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactions: t.procedure
    .input(
      type({
        id_user: 'string',
        id_connection: 'number.integer',
        id_account: 'number.integer',
        'expand?': 'string',
      }),
    )
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransaction: t.procedure
    .input(
      type({
        id_user: 'string',
        id_connection: 'number.integer',
        id_account: 'number.integer',
        id_transaction: 'number.integer',
        'expand?': 'string',
      }),
    )
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformations:
    t.procedure
      .input(
        type({
          id_user: 'string',
          id_connection: 'number.integer',
          id_account: 'number.integer',
          id_transaction: 'number.integer',
          'expand?': 'string',
        }),
      )
      .output(
        type({
          'total?': type('number').describe('total number of results'),
          transactioninformations: type(TransactionInformationSchema).array(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformations:
    t.procedure
      .input(
        type({
          id_user: 'string',
          id_connection: 'number.integer',
          id_account: 'number.integer',
          id_transaction: 'number.integer',
          'expand?': 'string',
        }),
      )
      .output(TransactionInformationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformations:
    t.procedure
      .input(
        type({
          id_user: 'string',
          id_connection: 'number.integer',
          id_account: 'number.integer',
          id_transaction: 'number.integer',
          'expand?': 'string',
        }),
      )
      .output(TransactionInformationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsIdInformation:
    t.procedure
      .input(
        type({
          id_user: 'string',
          id_connection: 'number.integer',
          id_account: 'number.integer',
          id_transaction: 'number.integer',
          id_information: 'number.integer',
          'expand?': 'string',
        }),
      )
      .output(TransactionInformationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsIdInformation:
    t.procedure
      .input(
        type({
          id_user: 'string',
          id_connection: 'number.integer',
          id_account: 'number.integer',
          id_transaction: 'number.integer',
          id_information: 'number.integer',
          'expand?': 'string',
        }),
      )
      .output(TransactionInformationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclusters: t.procedure
    .input(
      type({
        id_user: 'string',
        id_connection: 'number.integer',
        id_account: 'number.integer',
        'expand?': 'string',
      }),
    )
    .output(
      type({
        'total?': type('number').describe('total number of results'),
        transactionsclusters: type(TransactionsClusterSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclusters: t.procedure
    .input(
      type({
        id_user: 'string',
        id_connection: 'number.integer',
        id_account: 'number.integer',
        'expand?': 'string',
      }),
    )
    .output(TransactionsClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersIdTransactionscluster:
    t.procedure
      .input(
        type({
          id_user: 'string',
          id_connection: 'number.integer',
          id_account: 'number.integer',
          id_transactionscluster: 'number.integer',
          'expand?': 'string',
        }),
      )
      .output(TransactionsClusterSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersIdTransactionscluster:
    t.procedure
      .input(
        type({
          id_user: 'string',
          id_connection: 'number.integer',
          id_account: 'number.integer',
          id_transactionscluster: 'number.integer',
          'expand?': 'string',
        }),
      )
      .output(TransactionsClusterSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUsersIdUserConnectionsIdConnectionInformations: t.procedure
    .input(type({ id_user: 'string', id_connection: 'number.integer', 'expand?': 'string' }))
    .output(
      type({
        connections: type(ConnectionSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConnectionsIdConnectionLogs: t.procedure
    .input(
      type({
        id_user: 'number.integer',
        id_connection: 'number.integer',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'min_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'max_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'period?': 'string',
        'id_connector?': 'number.integer',
        'connector_uuid?': 'string',
        'error?': 'string',
        'id_source?': 'number.integer',
        'id_max?': 'number.integer',
        'expand?': 'string',
      }),
    )
    .output(
      type({
        connectionlogs: type(ConnectionLogSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConnectionsIdConnectionSources: t.procedure
    .input(type({ id_user: 'string', id_connection: 'number.integer', 'expand?': 'string' }))
    .output(
      type({
        sources: type(ConnectionSourceSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdUserConnectionsIdConnectionSourcesIdSource: t.procedure
    .input(
      type({
        id_user: 'string',
        id_connection: 'number.integer',
        id_source: 'number.integer',
        'background?': 'boolean',
        'expand?': 'string',
      }),
    )
    .output(ConnectionSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserConnectionsIdConnectionSourcesIdSource: t.procedure
    .input(
      type({
        id_user: 'string',
        id_connection: 'number.integer',
        id_source: 'number.integer',
        'background?': 'boolean',
        'expand?': 'string',
      }),
    )
    .output(ConnectionSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUserConnectionsIdConnectionSourcesIdSource: t.procedure
    .input(
      type({
        id_user: 'string',
        id_connection: 'number.integer',
        id_source: 'number.integer',
        'expand?': 'string',
      }),
    )
    .output(ConnectionSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConnectionsIdConnectionTransactionsclusters: t.procedure
    .input(type({ id_user: 'string', id_connection: 'number.integer', 'expand?': 'string' }))
    .output(
      type({
        'total?': type('number').describe('total number of results'),
        transactionsclusters: type(TransactionsClusterSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserConnectionsIdConnectionTransactionsclusters: t.procedure
    .input(type({ id_user: 'string', id_connection: 'number.integer', 'expand?': 'string' }))
    .output(TransactionsClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdUserConnectionsIdConnectionTransactionsclustersIdTransactionscluster: t.procedure
    .input(
      type({
        id_user: 'string',
        id_connection: 'number.integer',
        id_transactionscluster: 'number.integer',
        'expand?': 'string',
      }),
    )
    .output(TransactionsClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUserConnectionsIdConnectionTransactionsclustersIdTransactionscluster: t.procedure
    .input(
      type({
        id_user: 'string',
        id_connection: 'number.integer',
        id_transactionscluster: 'number.integer',
        'expand?': 'string',
      }),
    )
    .output(TransactionsClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserForecast: t.procedure.input(type({ id_user: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersIdUserLogs: t.procedure
    .input(
      type({
        id_user: 'number.integer',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'min_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'max_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'period?': 'string',
        'id_connection?': 'number.integer',
        'id_connector?': 'number.integer',
        'connector_uuid?': 'string',
        'error?': 'string',
        'id_source?': 'number.integer',
        'id_max?': 'number.integer',
        'expand?': 'string',
      }),
    )
    .output(
      type({
        connectionlogs: type(ConnectionLogSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserProfiles: t.procedure
    .input(type({ id_user: 'string', 'expand?': 'string' }))
    .output(
      type({
        profiles: type(ProfileSchema).array(),
        'total?': type('number').describe('total number of results'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserProfilesMain: t.procedure
    .input(type({ id_user: 'string', 'expand?': 'string' }))
    .output(ProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserProfilesIdProfile: t.procedure
    .input(type({ id_user: 'string', id_profile: 'number.integer', 'expand?': 'string' }))
    .output(ProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserToken: t.procedure
    .input(type({ id_user: 'string' }))
    .output(type({ token: 'unknown' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserTransactionsclusters: t.procedure
    .input(type({ id_user: 'string', 'expand?': 'string' }))
    .output(
      type({
        'total?': type('number').describe('total number of results'),
        transactionsclusters: type(TransactionsClusterSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserTransactionsclusters: t.procedure
    .input(type({ id_user: 'string', 'expand?': 'string' }))
    .output(TransactionsClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdUserTransactionsclustersIdTransactionscluster: t.procedure
    .input(
      type({ id_user: 'string', id_transactionscluster: 'number.integer', 'expand?': 'string' }),
    )
    .output(TransactionsClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUserTransactionsclustersIdTransactionscluster: t.procedure
    .input(
      type({ id_user: 'string', id_transactionscluster: 'number.integer', 'expand?': 'string' }),
    )
    .output(TransactionsClusterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
