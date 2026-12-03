import { t, type UnwrapSchema } from 'elysia'
import {
  AccountSchema,
  AccountLogSchema,
  AccountTypeSchema,
  AlertSchema,
  CategorySchema,
  ConnectionSchema,
  ConnectionLogSchema,
  ConnectionSourceSchema,
  ProfileSchema,
  TransactionSchema,
  TransactionInformationSchema,
  TransactionsClusterSchema,
  UserSchema,
} from '../../components/schemas'

export const UsersModel = {
  getUsersQuery: t.Object({ search: t.Optional(t.String()), expand: t.Optional(t.String()) }),
  getUsersResponse200: t.Object({
    total: t.Optional(t.Number({ description: 'total number of results' })),
    users: t.Array(UserSchema),
  }),
  getUsersById_userParams: t.Object({ id_user: t.String() }),
  getUsersById_userQuery: t.Object({ expand: t.Optional(t.String()) }),
  deleteUsersById_userParams: t.Object({ id_user: t.String() }),
  deleteUsersById_userQuery: t.Object({ expand: t.Optional(t.String()) }),
  getUsersById_userAccount_typesParams: t.Object({ id_user: t.String() }),
  getUsersById_userAccount_typesQuery: t.Object({ expand: t.Optional(t.String()) }),
  getUsersById_userAccount_typesResponse200: t.Object({
    accounttypes: t.Array(AccountTypeSchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
  getUsersById_userAccount_typesById_account_typeParams: t.Object({
    id_user: t.String(),
    id_account_type: t.Integer({ maximum: 9007199254740991 }),
  }),
  getUsersById_userAccount_typesById_account_typeQuery: t.Object({
    expand: t.Optional(t.String()),
  }),
  getUsersById_userAccountsById_accountCategoriesParams: t.Object({
    id_user: t.String(),
    id_account: t.Integer({ maximum: 9007199254740991 }),
  }),
  getUsersById_userAccountsById_accountTransactionsclustersParams: t.Object({
    id_user: t.String(),
    id_account: t.Integer({ maximum: 9007199254740991 }),
  }),
  getUsersById_userAccountsById_accountTransactionsclustersQuery: t.Object({
    expand: t.Optional(t.String()),
  }),
  getUsersById_userAccountsById_accountTransactionsclustersResponse200: t.Object({
    total: t.Optional(t.Number({ description: 'total number of results' })),
    transactionsclusters: t.Array(TransactionsClusterSchema),
  }),
  postUsersById_userAccountsById_accountTransactionsclustersParams: t.Object({
    id_user: t.String(),
    id_account: t.Integer({ maximum: 9007199254740991 }),
  }),
  postUsersById_userAccountsById_accountTransactionsclustersQuery: t.Object({
    expand: t.Optional(t.String()),
  }),
  putUsersById_userAccountsById_accountTransactionsclustersById_transactionsclusterParams: t.Object(
    {
      id_user: t.String(),
      id_account: t.Integer({ maximum: 9007199254740991 }),
      id_transactionscluster: t.Integer({ maximum: 9007199254740991 }),
    },
  ),
  putUsersById_userAccountsById_accountTransactionsclustersById_transactionsclusterQuery: t.Object({
    expand: t.Optional(t.String()),
  }),
  deleteUsersById_userAccountsById_accountTransactionsclustersById_transactionsclusterParams:
    t.Object({
      id_user: t.String(),
      id_account: t.Integer({ maximum: 9007199254740991 }),
      id_transactionscluster: t.Integer({ maximum: 9007199254740991 }),
    }),
  deleteUsersById_userAccountsById_accountTransactionsclustersById_transactionsclusterQuery:
    t.Object({ expand: t.Optional(t.String()) }),
  getUsersById_userAlertsParams: t.Object({ id_user: t.String() }),
  getUsersById_userAlertsQuery: t.Object({ expand: t.Optional(t.String()) }),
  getUsersById_userAlertsResponse200: t.Object({
    alerts: t.Array(AlertSchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
  getUsersById_userCategoriesParams: t.Object({ id_user: t.String() }),
  getUsersById_userCategoriesFullParams: t.Object({ id_user: t.String() }),
  getUsersById_userCategoriesFullQuery: t.Object({ expand: t.Optional(t.String()) }),
  getUsersById_userCategoriesFullResponse200: t.Object({
    categorys: t.Array(CategorySchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
  postUsersById_userCategoriesFullParams: t.Object({ id_user: t.String() }),
  postUsersById_userCategoriesFullQuery: t.Object({ expand: t.Optional(t.String()) }),
  postUsersById_userCategoriesFullBody: t.Form({
    accountant_account: t.Optional(t.String({ description: 'Accountant account number.' })),
    color: t.Optional(t.String({ description: 'Color of the category.' })),
    id_parent_category: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of the parent category.' }),
    ),
    id_parent_category_in_menu: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'ID of the parent category to be displayed.',
      }),
    ),
    income: t.Optional(
      t.BooleanString({
        description:
          'Is an income category. If null, this is both an income and an expense category.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Name of the category.' })),
    refundable: t.Optional(
      t.BooleanString({ description: 'This category accepts opposite sign of transactions.' }),
    ),
  }),
  putUsersById_userCategoriesFullById_fullParams: t.Object({
    id_user: t.String(),
    id_full: t.Integer({ maximum: 9007199254740991 }),
  }),
  putUsersById_userCategoriesFullById_fullQuery: t.Object({ expand: t.Optional(t.String()) }),
  putUsersById_userCategoriesFullById_fullBody: t.Form({
    accountant_account: t.Optional(t.String({ description: 'Accountant account number.' })),
    hide: t.Optional(
      t.String({ description: 'Hide (but not delete) a category. Must be 0, 1 or toggle.' }),
    ),
  }),
  deleteUsersById_userCategoriesFullById_fullParams: t.Object({
    id_user: t.String(),
    id_full: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteUsersById_userCategoriesFullById_fullQuery: t.Object({ expand: t.Optional(t.String()) }),
  getUsersById_userConfigParams: t.Object({ id_user: t.String() }),
  getUsersById_userConfigResponse200: t.Object({}),
  postUsersById_userConfigParams: t.Object({ id_user: t.String() }),
  deleteUsersById_userConfigParams: t.Object({ id_user: t.String() }),
  getUsersById_userConnectionsParams: t.Object({ id_user: t.String() }),
  getUsersById_userConnectionsQuery: t.Object({ expand: t.Optional(t.String()) }),
  getUsersById_userConnectionsResponse200: t.Object({
    connections: t.Array(ConnectionSchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
  postUsersById_userConnectionsParams: t.Object({ id_user: t.String() }),
  postUsersById_userConnectionsQuery: t.Object({
    source: t.Optional(t.String()),
    expand: t.Optional(t.String()),
  }),
  postUsersById_userConnectionsBody: t.Form({
    connector_uuid: t.Optional(
      t.String({ description: 'optional uuid of the connector (replaces id_connector)' }),
    ),
    id_connector: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'ID of the connector' }),
    ),
  }),
  deleteUsersById_userConnectionsParams: t.Object({ id_user: t.String() }),
  deleteUsersById_userConnectionsQuery: t.Object({ expand: t.Optional(t.String()) }),
  putUsersById_userConnectionsById_connectionParams: t.Object({
    id_user: t.String(),
    id_connection: t.Integer({ maximum: 9007199254740991 }),
  }),
  putUsersById_userConnectionsById_connectionQuery: t.Object({
    last_update: t.Optional(t.Date()),
    background: t.Optional(t.Boolean()),
    psu_requested: t.Optional(t.Boolean()),
    expand: t.Optional(t.String()),
  }),
  postUsersById_userConnectionsById_connectionParams: t.Object({
    id_user: t.String(),
    id_connection: t.Integer({ maximum: 9007199254740991 }),
  }),
  postUsersById_userConnectionsById_connectionQuery: t.Object({
    background: t.Optional(t.Boolean()),
    psu_requested: t.Optional(t.Boolean()),
    refresh_psd2_auth: t.Optional(t.Boolean()),
    expand: t.Optional(t.String()),
  }),
  postUsersById_userConnectionsById_connectionBody: t.Form({
    active: t.Optional(
      t.BooleanString({ description: 'Set if the connection synchronization is active' }),
    ),
    decoupled: t.Optional(
      t.BooleanString({ description: 'Try to update a connection with the decoupled error' }),
    ),
    expire: t.Optional(t.Date({ description: 'Set expiration of the connection to this date' })),
    login: t.Optional(t.String({ description: 'Set login to this new login' })),
    password: t.Optional(t.String({ description: 'Set password to this new password' })),
  }),
  deleteUsersById_userConnectionsById_connectionParams: t.Object({
    id_user: t.String(),
    id_connection: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteUsersById_userConnectionsById_connectionQuery: t.Object({ expand: t.Optional(t.String()) }),
  getUsersById_userConnectionsById_connectionAccountsParams: t.Object({
    id_user: t.String(),
    id_connection: t.Integer({ maximum: 9007199254740991 }),
  }),
  getUsersById_userConnectionsById_connectionAccountsQuery: t.Object({
    expand: t.Optional(t.String()),
  }),
  getUsersById_userConnectionsById_connectionAccountsResponse200: t.Object({
    accounts: t.Array(AccountSchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
  putUsersById_userConnectionsById_connectionAccountsParams: t.Object({
    id_user: t.String(),
    id_connection: t.Integer({ maximum: 9007199254740991 }),
  }),
  putUsersById_userConnectionsById_connectionAccountsQuery: t.Object({
    expand: t.Optional(t.String()),
  }),
  postUsersById_userConnectionsById_connectionAccountsParams: t.Object({
    id_user: t.String(),
    id_connection: t.Integer({ maximum: 9007199254740991 }),
  }),
  postUsersById_userConnectionsById_connectionAccountsQuery: t.Object({
    expand: t.Optional(t.String()),
  }),
  postUsersById_userConnectionsById_connectionAccountsBody: t.Form({
    balance: t.Optional(t.Numeric({ format: 'float', description: 'balance of account' })),
    iban: t.Optional(t.String({ description: 'IBAN of account' })),
    id_connection: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'the connection to attach to the account',
      }),
    ),
    id_currency: t.Optional(
      t.String({ description: "the currency of the account (default: 'EUR')" }),
    ),
    name: t.String({ description: 'name of account' }),
    number: t.Optional(t.String({ description: 'number of account' })),
  }),
  deleteUsersById_userConnectionsById_connectionAccountsParams: t.Object({
    id_user: t.String(),
    id_connection: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteUsersById_userConnectionsById_connectionAccountsQuery: t.Object({
    expand: t.Optional(t.String()),
  }),
  putUsersById_userConnectionsById_connectionAccountsById_accountParams: t.Object({
    id_user: t.String(),
    id_connection: t.Integer({ maximum: 9007199254740991 }),
    id_account: t.Integer({ maximum: 9007199254740991 }),
  }),
  putUsersById_userConnectionsById_connectionAccountsById_accountQuery: t.Object({
    expand: t.Optional(t.String()),
  }),
  putUsersById_userConnectionsById_connectionAccountsById_accountBody: t.Form({
    balance: t.Optional(t.Numeric({ format: 'float', description: 'Balance of the account' })),
    bookmarked: t.Optional(t.BooleanString({ description: 'If the account is bookmarked' })),
    disabled: t.Optional(
      t.BooleanString({ description: 'If the account is disabled (not synchronized)' }),
    ),
    display: t.Optional(t.BooleanString({ description: 'If the account is displayed' })),
    iban: t.Optional(t.String({ description: 'IBAN of the account' })),
    name: t.Optional(t.String({ description: 'Label of the account' })),
    usage: t.Optional(t.String({ description: 'Usage of the account : PRIV, ORGA or ASSO' })),
  }),
  deleteUsersById_userConnectionsById_connectionAccountsById_accountParams: t.Object({
    id_user: t.String(),
    id_connection: t.Integer({ maximum: 9007199254740991 }),
    id_account: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteUsersById_userConnectionsById_connectionAccountsById_accountQuery: t.Object({
    expand: t.Optional(t.String()),
  }),
  getUsersById_userConnectionsById_connectionAccountsById_accountCategoriesParams: t.Object({
    id_user: t.String(),
    id_connection: t.Integer({ maximum: 9007199254740991 }),
    id_account: t.Integer({ maximum: 9007199254740991 }),
  }),
  getUsersById_userConnectionsById_connectionAccountsById_accountDeltaParams: t.Object({
    id_user: t.String(),
    id_connection: t.Integer({ maximum: 9007199254740991 }),
    id_account: t.Integer({ maximum: 9007199254740991 }),
  }),
  getUsersById_userConnectionsById_connectionAccountsById_accountDeltaQuery: t.Object({
    min_date: t.Optional(t.Date()),
    max_date: t.Optional(t.Date()),
    period: t.Optional(t.String()),
  }),
  getUsersById_userConnectionsById_connectionAccountsById_accountLogsParams: t.Object({
    id_user: t.String(),
    id_connection: t.Integer({ maximum: 9007199254740991 }),
    id_account: t.Integer({ maximum: 9007199254740991 }),
  }),
  getUsersById_userConnectionsById_connectionAccountsById_accountLogsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    min_date: t.Optional(t.Date()),
    max_date: t.Optional(t.Date()),
    expand: t.Optional(t.String()),
  }),
  getUsersById_userConnectionsById_connectionAccountsById_accountLogsResponse200: t.Object({
    accountlogs: t.Array(AccountLogSchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
  getUsersById_userConnectionsById_connectionAccountsById_accountSourcesParams: t.Object({
    id_user: t.String(),
    id_connection: t.Integer({ maximum: 9007199254740991 }),
    id_account: t.Integer({ maximum: 9007199254740991 }),
  }),
  getUsersById_userConnectionsById_connectionAccountsById_accountSourcesQuery: t.Object({
    expand: t.Optional(t.String()),
  }),
  getUsersById_userConnectionsById_connectionAccountsById_accountSourcesResponse200: t.Object({
    sources: t.Array(ConnectionSourceSchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
  getUsersById_userConnectionsById_connectionAccountsById_accountTransactionsParams: t.Object({
    id_user: t.String(),
    id_connection: t.Integer({ maximum: 9007199254740991 }),
    id_account: t.Integer({ maximum: 9007199254740991 }),
  }),
  getUsersById_userConnectionsById_connectionAccountsById_accountTransactionsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    min_date: t.Optional(t.Date()),
    max_date: t.Optional(t.Date()),
    income: t.Optional(t.Boolean()),
    deleted: t.Optional(t.Boolean()),
    all: t.Optional(t.Boolean()),
    last_update: t.Optional(t.Date()),
    wording: t.Optional(t.String()),
    min_value: t.Optional(t.Number({ format: 'float' })),
    max_value: t.Optional(t.Number({ format: 'float' })),
    search: t.Optional(t.String()),
    value: t.Optional(t.String()),
    id_category: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    expand: t.Optional(t.String()),
  }),
  getUsersById_userConnectionsById_connectionAccountsById_accountTransactionsResponse200: t.Object({
    total: t.Optional(t.Number({ description: 'total number of results' })),
    transactions: t.Array(TransactionSchema),
  }),
  postUsersById_userConnectionsById_connectionAccountsById_accountTransactionsParams: t.Object({
    id_user: t.String(),
    id_connection: t.Integer({ maximum: 9007199254740991 }),
    id_account: t.Integer({ maximum: 9007199254740991 }),
  }),
  postUsersById_userConnectionsById_connectionAccountsById_accountTransactionsQuery: t.Object({
    expand: t.Optional(t.String()),
  }),
  postUsersById_userConnectionsById_connectionAccountsById_accountTransactionsBody: t.Form({
    active: t.Optional(
      t.BooleanString({
        description:
          '1 if the transaction should be taken into account by pfm services (default: 1)',
      }),
    ),
    coming: t.Optional(
      t.BooleanString({
        description: '1 if the transaction has already been debited (default: 0)',
      }),
    ),
    date: t.Date({ description: 'date of the transaction' }),
    date_scraped: t.Optional(
      t.Date({
        description:
          'date on which the transaction has been found for the first time. YYYY-MM-DD HH:MM:SS(default: now)',
      }),
    ),
    id_account: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'account of the transaction. If not supplied, it has to be given in the route',
      }),
    ),
    original_wording: t.String({ description: 'label of the transaction' }),
    rdate: t.Optional(
      t.Date({ description: 'realisation date of the transaction (default: value of date)' }),
    ),
    state: t.Optional(t.String({ description: 'nature of the transaction (default: new)' })),
    type: t.Optional(t.String({ description: 'type of the transaction (default: unknown)' })),
    value: t.Integer({ maximum: 9007199254740991, description: 'vallue of the transaction' }),
  }),
  deleteUsersById_userConnectionsById_connectionAccountsById_accountTransactionsParams: t.Object({
    id_user: t.String(),
    id_connection: t.Integer({ maximum: 9007199254740991 }),
    id_account: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteUsersById_userConnectionsById_connectionAccountsById_accountTransactionsQuery: t.Object({
    expand: t.Optional(t.String()),
  }),
  putUsersById_userConnectionsById_connectionAccountsById_accountTransactionsById_transactionParams:
    t.Object({
      id_user: t.String(),
      id_connection: t.Integer({ maximum: 9007199254740991 }),
      id_account: t.Integer({ maximum: 9007199254740991 }),
      id_transaction: t.Integer({ maximum: 9007199254740991 }),
    }),
  putUsersById_userConnectionsById_connectionAccountsById_accountTransactionsById_transactionQuery:
    t.Object({ expand: t.Optional(t.String()) }),
  putUsersById_userConnectionsById_connectionAccountsById_accountTransactionsById_transactionBody:
    t.Form({
      active: t.Optional(
        t.BooleanString({
          description:
            "if false, transaction isn't considered in analyzisis endpoints (like /balances)",
        }),
      ),
      application_date: t.Optional(
        t.Date({ description: 'change application date of the transaction' }),
      ),
      comment: t.Optional(t.String({ description: 'change comment' })),
      id_category: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'ID of the associated category' }),
      ),
      wording: t.Optional(t.String({ description: 'user rewording of the transaction' })),
    }),
  getUsersById_userConnectionsById_connectionAccountsById_accountTransactionsById_transactionInformationsParams:
    t.Object({
      id_user: t.String(),
      id_connection: t.Integer({ maximum: 9007199254740991 }),
      id_account: t.Integer({ maximum: 9007199254740991 }),
      id_transaction: t.Integer({ maximum: 9007199254740991 }),
    }),
  getUsersById_userConnectionsById_connectionAccountsById_accountTransactionsById_transactionInformationsQuery:
    t.Object({ expand: t.Optional(t.String()) }),
  getUsersById_userConnectionsById_connectionAccountsById_accountTransactionsById_transactionInformationsResponse200:
    t.Object({
      total: t.Optional(t.Number({ description: 'total number of results' })),
      transactioninformations: t.Array(TransactionInformationSchema),
    }),
  putUsersById_userConnectionsById_connectionAccountsById_accountTransactionsById_transactionInformationsParams:
    t.Object({
      id_user: t.String(),
      id_connection: t.Integer({ maximum: 9007199254740991 }),
      id_account: t.Integer({ maximum: 9007199254740991 }),
      id_transaction: t.Integer({ maximum: 9007199254740991 }),
    }),
  putUsersById_userConnectionsById_connectionAccountsById_accountTransactionsById_transactionInformationsQuery:
    t.Object({ expand: t.Optional(t.String()) }),
  deleteUsersById_userConnectionsById_connectionAccountsById_accountTransactionsById_transactionInformationsParams:
    t.Object({
      id_user: t.String(),
      id_connection: t.Integer({ maximum: 9007199254740991 }),
      id_account: t.Integer({ maximum: 9007199254740991 }),
      id_transaction: t.Integer({ maximum: 9007199254740991 }),
    }),
  deleteUsersById_userConnectionsById_connectionAccountsById_accountTransactionsById_transactionInformationsQuery:
    t.Object({ expand: t.Optional(t.String()) }),
  getUsersById_userConnectionsById_connectionAccountsById_accountTransactionsById_transactionInformationsById_informationParams:
    t.Object({
      id_user: t.String(),
      id_connection: t.Integer({ maximum: 9007199254740991 }),
      id_account: t.Integer({ maximum: 9007199254740991 }),
      id_transaction: t.Integer({ maximum: 9007199254740991 }),
      id_information: t.Integer({ maximum: 9007199254740991 }),
    }),
  getUsersById_userConnectionsById_connectionAccountsById_accountTransactionsById_transactionInformationsById_informationQuery:
    t.Object({ expand: t.Optional(t.String()) }),
  deleteUsersById_userConnectionsById_connectionAccountsById_accountTransactionsById_transactionInformationsById_informationParams:
    t.Object({
      id_user: t.String(),
      id_connection: t.Integer({ maximum: 9007199254740991 }),
      id_account: t.Integer({ maximum: 9007199254740991 }),
      id_transaction: t.Integer({ maximum: 9007199254740991 }),
      id_information: t.Integer({ maximum: 9007199254740991 }),
    }),
  deleteUsersById_userConnectionsById_connectionAccountsById_accountTransactionsById_transactionInformationsById_informationQuery:
    t.Object({ expand: t.Optional(t.String()) }),
  getUsersById_userConnectionsById_connectionAccountsById_accountTransactionsclustersParams:
    t.Object({
      id_user: t.String(),
      id_connection: t.Integer({ maximum: 9007199254740991 }),
      id_account: t.Integer({ maximum: 9007199254740991 }),
    }),
  getUsersById_userConnectionsById_connectionAccountsById_accountTransactionsclustersQuery:
    t.Object({ expand: t.Optional(t.String()) }),
  getUsersById_userConnectionsById_connectionAccountsById_accountTransactionsclustersResponse200:
    t.Object({
      total: t.Optional(t.Number({ description: 'total number of results' })),
      transactionsclusters: t.Array(TransactionsClusterSchema),
    }),
  postUsersById_userConnectionsById_connectionAccountsById_accountTransactionsclustersParams:
    t.Object({
      id_user: t.String(),
      id_connection: t.Integer({ maximum: 9007199254740991 }),
      id_account: t.Integer({ maximum: 9007199254740991 }),
    }),
  postUsersById_userConnectionsById_connectionAccountsById_accountTransactionsclustersQuery:
    t.Object({ expand: t.Optional(t.String()) }),
  putUsersById_userConnectionsById_connectionAccountsById_accountTransactionsclustersById_transactionsclusterParams:
    t.Object({
      id_user: t.String(),
      id_connection: t.Integer({ maximum: 9007199254740991 }),
      id_account: t.Integer({ maximum: 9007199254740991 }),
      id_transactionscluster: t.Integer({ maximum: 9007199254740991 }),
    }),
  putUsersById_userConnectionsById_connectionAccountsById_accountTransactionsclustersById_transactionsclusterQuery:
    t.Object({ expand: t.Optional(t.String()) }),
  deleteUsersById_userConnectionsById_connectionAccountsById_accountTransactionsclustersById_transactionsclusterParams:
    t.Object({
      id_user: t.String(),
      id_connection: t.Integer({ maximum: 9007199254740991 }),
      id_account: t.Integer({ maximum: 9007199254740991 }),
      id_transactionscluster: t.Integer({ maximum: 9007199254740991 }),
    }),
  deleteUsersById_userConnectionsById_connectionAccountsById_accountTransactionsclustersById_transactionsclusterQuery:
    t.Object({ expand: t.Optional(t.String()) }),
  getUsersById_userConnectionsById_connectionInformationsParams: t.Object({
    id_user: t.String(),
    id_connection: t.Integer({ maximum: 9007199254740991 }),
  }),
  getUsersById_userConnectionsById_connectionInformationsQuery: t.Object({
    expand: t.Optional(t.String()),
  }),
  getUsersById_userConnectionsById_connectionInformationsResponse200: t.Object({
    connections: t.Array(ConnectionSchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
  getUsersById_userConnectionsById_connectionLogsParams: t.Object({
    id_user: t.String(),
    id_connection: t.Integer({ maximum: 9007199254740991 }),
  }),
  getUsersById_userConnectionsById_connectionLogsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    min_date: t.Optional(t.Date()),
    max_date: t.Optional(t.Date()),
    period: t.Optional(t.String()),
    id_user: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    id_connection: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    id_connector: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    connector_uuid: t.Optional(t.String()),
    error: t.Optional(t.String()),
    id_source: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    id_max: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    expand: t.Optional(t.String()),
  }),
  getUsersById_userConnectionsById_connectionLogsResponse200: t.Object({
    connectionlogs: t.Array(ConnectionLogSchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
  getUsersById_userConnectionsById_connectionSourcesParams: t.Object({
    id_user: t.String(),
    id_connection: t.Integer({ maximum: 9007199254740991 }),
  }),
  getUsersById_userConnectionsById_connectionSourcesQuery: t.Object({
    expand: t.Optional(t.String()),
  }),
  getUsersById_userConnectionsById_connectionSourcesResponse200: t.Object({
    sources: t.Array(ConnectionSourceSchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
  putUsersById_userConnectionsById_connectionSourcesById_sourceParams: t.Object({
    id_user: t.String(),
    id_connection: t.Integer({ maximum: 9007199254740991 }),
    id_source: t.Integer({ maximum: 9007199254740991 }),
  }),
  putUsersById_userConnectionsById_connectionSourcesById_sourceQuery: t.Object({
    background: t.Optional(t.Boolean()),
    expand: t.Optional(t.String()),
  }),
  putUsersById_userConnectionsById_connectionSourcesById_sourceBody: t.Form({
    disabled: t.Optional(t.BooleanString({ description: 'to enable or disable connector source' })),
    force: t.Optional(
      t.BooleanString({
        description: "whether to force the synchronization on the source if it's in error",
      }),
    ),
    synchronize: t.Optional(
      t.BooleanString({
        description: "whether to force a synchronization on the source if it's not disabled",
      }),
    ),
  }),
  postUsersById_userConnectionsById_connectionSourcesById_sourceParams: t.Object({
    id_user: t.String(),
    id_connection: t.Integer({ maximum: 9007199254740991 }),
    id_source: t.Integer({ maximum: 9007199254740991 }),
  }),
  postUsersById_userConnectionsById_connectionSourcesById_sourceQuery: t.Object({
    background: t.Optional(t.Boolean()),
    expand: t.Optional(t.String()),
  }),
  postUsersById_userConnectionsById_connectionSourcesById_sourceBody: t.Form({
    disabled: t.Optional(t.BooleanString({ description: 'to enable or disable connector source' })),
    synchronize: t.Optional(
      t.BooleanString({
        description: "whether to force a synchronization on the source if it's not disabled",
      }),
    ),
  }),
  deleteUsersById_userConnectionsById_connectionSourcesById_sourceParams: t.Object({
    id_user: t.String(),
    id_connection: t.Integer({ maximum: 9007199254740991 }),
    id_source: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteUsersById_userConnectionsById_connectionSourcesById_sourceQuery: t.Object({
    expand: t.Optional(t.String()),
  }),
  getUsersById_userConnectionsById_connectionTransactionsclustersParams: t.Object({
    id_user: t.String(),
    id_connection: t.Integer({ maximum: 9007199254740991 }),
  }),
  getUsersById_userConnectionsById_connectionTransactionsclustersQuery: t.Object({
    expand: t.Optional(t.String()),
  }),
  getUsersById_userConnectionsById_connectionTransactionsclustersResponse200: t.Object({
    total: t.Optional(t.Number({ description: 'total number of results' })),
    transactionsclusters: t.Array(TransactionsClusterSchema),
  }),
  postUsersById_userConnectionsById_connectionTransactionsclustersParams: t.Object({
    id_user: t.String(),
    id_connection: t.Integer({ maximum: 9007199254740991 }),
  }),
  postUsersById_userConnectionsById_connectionTransactionsclustersQuery: t.Object({
    expand: t.Optional(t.String()),
  }),
  putUsersById_userConnectionsById_connectionTransactionsclustersById_transactionsclusterParams:
    t.Object({
      id_user: t.String(),
      id_connection: t.Integer({ maximum: 9007199254740991 }),
      id_transactionscluster: t.Integer({ maximum: 9007199254740991 }),
    }),
  putUsersById_userConnectionsById_connectionTransactionsclustersById_transactionsclusterQuery:
    t.Object({ expand: t.Optional(t.String()) }),
  deleteUsersById_userConnectionsById_connectionTransactionsclustersById_transactionsclusterParams:
    t.Object({
      id_user: t.String(),
      id_connection: t.Integer({ maximum: 9007199254740991 }),
      id_transactionscluster: t.Integer({ maximum: 9007199254740991 }),
    }),
  deleteUsersById_userConnectionsById_connectionTransactionsclustersById_transactionsclusterQuery:
    t.Object({ expand: t.Optional(t.String()) }),
  getUsersById_userForecastParams: t.Object({ id_user: t.String() }),
  getUsersById_userLogsParams: t.Object({ id_user: t.String() }),
  getUsersById_userLogsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    min_date: t.Optional(t.Date()),
    max_date: t.Optional(t.Date()),
    period: t.Optional(t.String()),
    id_user: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    id_connection: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    id_connector: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    connector_uuid: t.Optional(t.String()),
    error: t.Optional(t.String()),
    id_source: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    id_max: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    expand: t.Optional(t.String()),
  }),
  getUsersById_userLogsResponse200: t.Object({
    connectionlogs: t.Array(ConnectionLogSchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
  getUsersById_userProfilesParams: t.Object({ id_user: t.String() }),
  getUsersById_userProfilesQuery: t.Object({ expand: t.Optional(t.String()) }),
  getUsersById_userProfilesResponse200: t.Object({
    profiles: t.Array(ProfileSchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
  getUsersById_userProfilesMainParams: t.Object({ id_user: t.String() }),
  getUsersById_userProfilesMainQuery: t.Object({ expand: t.Optional(t.String()) }),
  getUsersById_userProfilesById_profileParams: t.Object({
    id_user: t.String(),
    id_profile: t.Integer({ maximum: 9007199254740991 }),
  }),
  getUsersById_userProfilesById_profileQuery: t.Object({ expand: t.Optional(t.String()) }),
  postUsersById_userTokenParams: t.Object({ id_user: t.String() }),
  postUsersById_userTokenBody: t.Form({
    application: t.String({ description: 'application name' }),
  }),
  postUsersById_userTokenResponse200: t.Object({}),
  getUsersById_userTransactionsclustersParams: t.Object({ id_user: t.String() }),
  getUsersById_userTransactionsclustersQuery: t.Object({ expand: t.Optional(t.String()) }),
  getUsersById_userTransactionsclustersResponse200: t.Object({
    total: t.Optional(t.Number({ description: 'total number of results' })),
    transactionsclusters: t.Array(TransactionsClusterSchema),
  }),
  postUsersById_userTransactionsclustersParams: t.Object({ id_user: t.String() }),
  postUsersById_userTransactionsclustersQuery: t.Object({ expand: t.Optional(t.String()) }),
  putUsersById_userTransactionsclustersById_transactionsclusterParams: t.Object({
    id_user: t.String(),
    id_transactionscluster: t.Integer({ maximum: 9007199254740991 }),
  }),
  putUsersById_userTransactionsclustersById_transactionsclusterQuery: t.Object({
    expand: t.Optional(t.String()),
  }),
  deleteUsersById_userTransactionsclustersById_transactionsclusterParams: t.Object({
    id_user: t.String(),
    id_transactionscluster: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteUsersById_userTransactionsclustersById_transactionsclusterQuery: t.Object({
    expand: t.Optional(t.String()),
  }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
