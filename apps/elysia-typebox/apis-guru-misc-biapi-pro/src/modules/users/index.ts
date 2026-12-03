import { Elysia, t } from 'elysia'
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
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    Account: AccountSchema,
    AccountLog: AccountLogSchema,
    AccountType: AccountTypeSchema,
    Alert: AlertSchema,
    Category: CategorySchema,
    Connection: ConnectionSchema,
    ConnectionLog: ConnectionLogSchema,
    ConnectionSource: ConnectionSourceSchema,
    Profile: ProfileSchema,
    Transaction: TransactionSchema,
    TransactionInformation: TransactionInformationSchema,
    TransactionsCluster: TransactionsClusterSchema,
    User: UserSchema,
  })
  .get('/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.getUsersQuery,
    response: { 200: UsersModel.getUsersResponse200 },
    detail: { tags: ['Users management'], summary: 'Get users', operationId: 'getUsers' },
  })
  .get('/users/:id_user', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersById_userParams,
    query: UsersModel.getUsersById_userQuery,
    response: { 200: 'User' },
    detail: {
      tags: ['Users management', 'PFM', 'Authentication'],
      summary: 'Get a user',
      operationId: 'getUsersById_user',
    },
  })
  .delete('/users/:id_user', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.deleteUsersById_userParams,
    query: UsersModel.deleteUsersById_userQuery,
    response: { 200: 'User' },
    detail: {
      tags: ['Authentication', 'Users management'],
      summary: 'Delete the user',
      description: 'This endpoint deletes the user.<br><br>',
      operationId: 'deleteUsersById_user',
    },
  })
  .get('/users/:id_user/account_types', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersById_userAccount_typesParams,
    query: UsersModel.getUsersById_userAccount_typesQuery,
    response: { 200: UsersModel.getUsersById_userAccount_typesResponse200 },
    detail: {
      tags: ['Banks'],
      summary: 'Get account types',
      operationId: 'getUsersById_userAccount_types',
    },
  })
  .get('/users/:id_user/account_types/:id_account_type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersById_userAccount_typesById_account_typeParams,
    query: UsersModel.getUsersById_userAccount_typesById_account_typeQuery,
    response: { 200: 'AccountType' },
    detail: {
      tags: ['Banks'],
      summary: 'Get an account type',
      operationId: 'getUsersById_userAccount_typesById_account_type',
    },
  })
  .get('/users/:id_user/accounts/:id_account/categories', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersById_userAccountsById_accountCategoriesParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Banks'],
      summary: 'Get the category',
      description: "Ressource to get categories for the user's transactions<br><br>",
      operationId: 'getUsersById_userAccountsById_accountCategories',
    },
  })
  .get('/users/:id_user/accounts/:id_account/transactionsclusters', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersById_userAccountsById_accountTransactionsclustersParams,
    query: UsersModel.getUsersById_userAccountsById_accountTransactionsclustersQuery,
    response: {
      200: UsersModel.getUsersById_userAccountsById_accountTransactionsclustersResponse200,
    },
    detail: {
      tags: ['Banks'],
      summary: 'Get clustered transactions',
      operationId: 'getUsersById_userAccountsById_accountTransactionsclusters',
    },
  })
  .post('/users/:id_user/accounts/:id_account/transactionsclusters', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.postUsersById_userAccountsById_accountTransactionsclustersParams,
    query: UsersModel.postUsersById_userAccountsById_accountTransactionsclustersQuery,
    response: { 200: 'TransactionsCluster' },
    detail: {
      tags: ['Banks'],
      summary: 'Create clustered transaction',
      description:
        'Form params : - next_date (date) required: Date of transaction - mean_amount (decimal) required: Mean Amount - wording (string) required: name of transaction - id_account (id) required: related account<br><br>',
      operationId: 'postUsersById_userAccountsById_accountTransactionsclusters',
    },
  })
  .put(
    '/users/:id_user/accounts/:id_account/transactionsclusters/:id_transactionscluster',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        UsersModel.putUsersById_userAccountsById_accountTransactionsclustersById_transactionsclusterParams,
      query:
        UsersModel.putUsersById_userAccountsById_accountTransactionsclustersById_transactionsclusterQuery,
      response: { 200: 'TransactionsCluster' },
      detail: {
        tags: ['Banks'],
        summary: 'Edit a clustered transaction',
        description:
          'Form params : - next_date (date): Date of transaction - mean_amount (decimal): Mean Amount - wording (string): name of transaction - id_account (id): related account - id_category (id): related category - enabled (bool): is enabled<br><br>',
        operationId:
          'putUsersById_userAccountsById_accountTransactionsclustersById_transactionscluster',
      },
    },
  )
  .delete(
    '/users/:id_user/accounts/:id_account/transactionsclusters/:id_transactionscluster',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        UsersModel.deleteUsersById_userAccountsById_accountTransactionsclustersById_transactionsclusterParams,
      query:
        UsersModel.deleteUsersById_userAccountsById_accountTransactionsclustersById_transactionsclusterQuery,
      response: { 200: 'TransactionsCluster' },
      detail: {
        tags: ['Banks'],
        summary: 'Delete a clustered transaction',
        operationId:
          'deleteUsersById_userAccountsById_accountTransactionsclustersById_transactionscluster',
      },
    },
  )
  .get('/users/:id_user/alerts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersById_userAlertsParams,
    query: UsersModel.getUsersById_userAlertsQuery,
    response: { 200: UsersModel.getUsersById_userAlertsResponse200 },
    detail: { tags: ['Banks'], summary: 'Get alerts', operationId: 'getUsersById_userAlerts' },
  })
  .get('/users/:id_user/categories', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersById_userCategoriesParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Banks'],
      summary: 'Get the category',
      description: "Ressource to get categories for the user's transactions<br><br>",
      operationId: 'getUsersById_userCategories',
    },
  })
  .get('/users/:id_user/categories/full', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersById_userCategoriesFullParams,
    query: UsersModel.getUsersById_userCategoriesFullQuery,
    response: { 200: UsersModel.getUsersById_userCategoriesFullResponse200 },
    detail: {
      tags: ['Banks'],
      summary: 'Get the category',
      description: 'Ressource to get categories<br><br>',
      operationId: 'getUsersById_userCategoriesFull',
    },
  })
  .post('/users/:id_user/categories/full', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.postUsersById_userCategoriesFullParams,
    query: UsersModel.postUsersById_userCategoriesFullQuery,
    body: UsersModel.postUsersById_userCategoriesFullBody,
    response: { 200: 'Category' },
    detail: {
      tags: ['Banks'],
      summary: 'Create a new transaction category',
      operationId: 'postUsersById_userCategoriesFull',
    },
  })
  .put('/users/:id_user/categories/full/:id_full', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.putUsersById_userCategoriesFullById_fullParams,
    query: UsersModel.putUsersById_userCategoriesFullById_fullQuery,
    body: UsersModel.putUsersById_userCategoriesFullById_fullBody,
    response: { 200: 'Category' },
    detail: {
      tags: ['Banks'],
      summary: 'Modify a user-created category',
      operationId: 'putUsersById_userCategoriesFullById_full',
    },
  })
  .delete('/users/:id_user/categories/full/:id_full', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.deleteUsersById_userCategoriesFullById_fullParams,
    query: UsersModel.deleteUsersById_userCategoriesFullById_fullQuery,
    response: { 200: 'Category' },
    detail: {
      tags: ['Banks'],
      summary: 'Delete a user-created transaction category',
      operationId: 'deleteUsersById_userCategoriesFullById_full',
    },
  })
  .get('/users/:id_user/config', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersById_userConfigParams,
    response: { 200: UsersModel.getUsersById_userConfigResponse200 },
    detail: {
      tags: ['Users management'],
      summary: 'Get configuration of a user.',
      description: '<br><br>',
      operationId: 'getUsersById_userConfig',
    },
  })
  .post('/users/:id_user/config', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.postUsersById_userConfigParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Users management'],
      summary:
        "Change configuration of a user. modifications on keys prefixed by 'biapi.' (except callback_url) are ignored",
      operationId: 'postUsersById_userConfig',
    },
  })
  .delete('/users/:id_user/config', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.deleteUsersById_userConfigParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Users management'],
      summary:
        "Delete the given user configurations. deletions on keys prefixed by 'biapi.' (except callback_url) are ignored",
      description: '- keys (string): list of coma separated keys to be deleted.<br><br>',
      operationId: 'deleteUsersById_userConfig',
    },
  })
  .get('/users/:id_user/connections', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersById_userConnectionsParams,
    query: UsersModel.getUsersById_userConnectionsQuery,
    response: { 200: UsersModel.getUsersById_userConnectionsResponse200 },
    detail: {
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get connections',
      operationId: 'getUsersById_userConnections',
    },
  })
  .post('/users/:id_user/connections', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.postUsersById_userConnectionsParams,
    query: UsersModel.postUsersById_userConnectionsQuery,
    body: UsersModel.postUsersById_userConnectionsBody,
    response: { 200: 'Connection' },
    detail: {
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Add a new connection.',
      description:
        'Create a new connection to a given bank or provider. You have to give all needed parameters (use /banks/ID/fields or /providers/ID/fields to get them).<br><br>',
      operationId: 'postUsersById_userConnections',
    },
  })
  .delete('/users/:id_user/connections', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.deleteUsersById_userConnectionsParams,
    query: UsersModel.deleteUsersById_userConnectionsQuery,
    response: { 200: 'Connection' },
    detail: {
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Delete all connections',
      operationId: 'deleteUsersById_userConnections',
    },
  })
  .put('/users/:id_user/connections/:id_connection', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.putUsersById_userConnectionsById_connectionParams,
    query: UsersModel.putUsersById_userConnectionsById_connectionQuery,
    response: { 200: 'Connection' },
    detail: {
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Force synchronisation of a connection.',
      description:
        'We suggest to pass parameter expand=accounts[transactions] to get all *new* and *updated* transactions.<br><br>',
      operationId: 'putUsersById_userConnectionsById_connection',
    },
  })
  .post('/users/:id_user/connections/:id_connection', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.postUsersById_userConnectionsById_connectionParams,
    query: UsersModel.postUsersById_userConnectionsById_connectionQuery,
    body: UsersModel.postUsersById_userConnectionsById_connectionBody,
    response: { 200: 'Connection' },
    detail: {
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Update a connection.',
      description:
        'Give new parameters to change on the configuration of this connection (for example "password").<br><br>It tests connection to website, and if it fails, a 400 response is given with the error code "wrongpass" or "websiteUnavailable".<br><br>You can also supply meta-parameters on connection, like \'active\' or \'expire\'.<br><br>It\'s possible to execute the update/synchronization in the background with a query parameter. If done in background this endpoint will respond with data that is not yet updated. To obtain updated data, polling is required as the the data will be filled in the background.<br><br>',
      operationId: 'postUsersById_userConnectionsById_connection',
    },
  })
  .delete('/users/:id_user/connections/:id_connection', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.deleteUsersById_userConnectionsById_connectionParams,
    query: UsersModel.deleteUsersById_userConnectionsById_connectionQuery,
    response: { 200: 'Connection' },
    detail: {
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Delete a connection.',
      description:
        'This endpoint deletes a connection and all related accounts and transactions.<br><br>',
      operationId: 'deleteUsersById_userConnectionsById_connection',
    },
  })
  .get('/users/:id_user/connections/:id_connection/accounts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersById_userConnectionsById_connectionAccountsParams,
    query: UsersModel.getUsersById_userConnectionsById_connectionAccountsQuery,
    response: { 200: UsersModel.getUsersById_userConnectionsById_connectionAccountsResponse200 },
    detail: {
      tags: ['Banks'],
      summary: 'Get accounts list.',
      operationId: 'getUsersById_userConnectionsById_connectionAccounts',
    },
  })
  .put('/users/:id_user/connections/:id_connection/accounts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.putUsersById_userConnectionsById_connectionAccountsParams,
    query: UsersModel.putUsersById_userConnectionsById_connectionAccountsQuery,
    response: { 200: 'Account' },
    detail: {
      tags: ['Banks'],
      summary: 'Update many accounts at once',
      operationId: 'putUsersById_userConnectionsById_connectionAccounts',
    },
  })
  .post('/users/:id_user/connections/:id_connection/accounts', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.postUsersById_userConnectionsById_connectionAccountsParams,
    query: UsersModel.postUsersById_userConnectionsById_connectionAccountsQuery,
    body: UsersModel.postUsersById_userConnectionsById_connectionAccountsBody,
    response: { 200: 'Account' },
    detail: {
      tags: ['Banks'],
      summary: 'Create an account',
      description: 'This endpoint creates an account related to a connection or not.<br><br>',
      operationId: 'postUsersById_userConnectionsById_connectionAccounts',
    },
  })
  .delete('/users/:id_user/connections/:id_connection/accounts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.deleteUsersById_userConnectionsById_connectionAccountsParams,
    query: UsersModel.deleteUsersById_userConnectionsById_connectionAccountsQuery,
    response: { 200: 'Account' },
    detail: {
      tags: ['Banks'],
      summary: 'Delete all accounts',
      operationId: 'deleteUsersById_userConnectionsById_connectionAccounts',
    },
  })
  .put(
    '/users/:id_user/connections/:id_connection/accounts/:id_account',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: UsersModel.putUsersById_userConnectionsById_connectionAccountsById_accountParams,
      query: UsersModel.putUsersById_userConnectionsById_connectionAccountsById_accountQuery,
      body: UsersModel.putUsersById_userConnectionsById_connectionAccountsById_accountBody,
      response: { 200: 'Account' },
      detail: {
        tags: ['Banks'],
        summary: 'Update an account',
        description: 'It updates a specific account<br><br>',
        operationId: 'putUsersById_userConnectionsById_connectionAccountsById_account',
      },
    },
  )
  .delete(
    '/users/:id_user/connections/:id_connection/accounts/:id_account',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: UsersModel.deleteUsersById_userConnectionsById_connectionAccountsById_accountParams,
      query: UsersModel.deleteUsersById_userConnectionsById_connectionAccountsById_accountQuery,
      response: { 200: 'Account' },
      detail: {
        tags: ['Banks'],
        summary: 'Delete an account.',
        description: 'It deletes a specific account.<br><br>',
        operationId: 'deleteUsersById_userConnectionsById_connectionAccountsById_account',
      },
    },
  )
  .get(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/categories',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        UsersModel.getUsersById_userConnectionsById_connectionAccountsById_accountCategoriesParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['Banks'],
        summary: 'Get the category',
        description: "Ressource to get categories for the user's transactions<br><br>",
        operationId: 'getUsersById_userConnectionsById_connectionAccountsById_accountCategories',
      },
    },
  )
  .get(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/delta',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: UsersModel.getUsersById_userConnectionsById_connectionAccountsById_accountDeltaParams,
      query: UsersModel.getUsersById_userConnectionsById_connectionAccountsById_accountDeltaQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Banks'],
        summary: 'Get deltas of accounts',
        description:
          'Get account delta between sums of transactions and difference of account balance for the given period.<br><br>',
        operationId: 'getUsersById_userConnectionsById_connectionAccountsById_accountDelta',
      },
    },
  )
  .get(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/logs',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: UsersModel.getUsersById_userConnectionsById_connectionAccountsById_accountLogsParams,
      query: UsersModel.getUsersById_userConnectionsById_connectionAccountsById_accountLogsQuery,
      response: {
        200: UsersModel.getUsersById_userConnectionsById_connectionAccountsById_accountLogsResponse200,
      },
      detail: {
        tags: ['Banks'],
        summary: 'Get accounts logs.',
        description:
          'Get logs of account. By default, it selects logs for the last month. You can use "min_date" and "max_date" to change boundary dates.<br><br>',
        operationId: 'getUsersById_userConnectionsById_connectionAccountsById_accountLogs',
      },
    },
  )
  .get(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/sources',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        UsersModel.getUsersById_userConnectionsById_connectionAccountsById_accountSourcesParams,
      query: UsersModel.getUsersById_userConnectionsById_connectionAccountsById_accountSourcesQuery,
      response: {
        200: UsersModel.getUsersById_userConnectionsById_connectionAccountsById_accountSourcesResponse200,
      },
      detail: {
        tags: ['Banks'],
        summary: 'Get account sources',
        operationId: 'getUsersById_userConnectionsById_connectionAccountsById_accountSources',
      },
    },
  )
  .get(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/transactions',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        UsersModel.getUsersById_userConnectionsById_connectionAccountsById_accountTransactionsParams,
      query:
        UsersModel.getUsersById_userConnectionsById_connectionAccountsById_accountTransactionsQuery,
      response: {
        200: UsersModel.getUsersById_userConnectionsById_connectionAccountsById_accountTransactionsResponse200,
      },
      detail: {
        tags: ['Banks'],
        summary: 'Get transactions',
        description:
          'Get list of transactions.<br><br>By default, it selects transactions for the last month. You can use "min_date" and "max_date" to change boundary dates.<br><br>',
        operationId: 'getUsersById_userConnectionsById_connectionAccountsById_accountTransactions',
      },
    },
  )
  .post(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/transactions',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params:
        UsersModel.postUsersById_userConnectionsById_connectionAccountsById_accountTransactionsParams,
      query:
        UsersModel.postUsersById_userConnectionsById_connectionAccountsById_accountTransactionsQuery,
      body: UsersModel.postUsersById_userConnectionsById_connectionAccountsById_accountTransactionsBody,
      response: { 200: 'Transaction' },
      detail: {
        tags: ['Banks'],
        summary: 'Create transactions',
        description:
          'Create transactions for the supplied account or the account whose id is given with form parameters. It requires an array of transaction dictionaries.<br><br><br><br>',
        operationId: 'postUsersById_userConnectionsById_connectionAccountsById_accountTransactions',
      },
    },
  )
  .delete(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/transactions',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        UsersModel.deleteUsersById_userConnectionsById_connectionAccountsById_accountTransactionsParams,
      query:
        UsersModel.deleteUsersById_userConnectionsById_connectionAccountsById_accountTransactionsQuery,
      response: { 200: 'Transaction' },
      detail: {
        tags: ['Banks'],
        summary: 'Delete transactions',
        operationId:
          'deleteUsersById_userConnectionsById_connectionAccountsById_accountTransactions',
      },
    },
  )
  .put(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/transactions/:id_transaction',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params:
        UsersModel.putUsersById_userConnectionsById_connectionAccountsById_accountTransactionsById_transactionParams,
      query:
        UsersModel.putUsersById_userConnectionsById_connectionAccountsById_accountTransactionsById_transactionQuery,
      body: UsersModel.putUsersById_userConnectionsById_connectionAccountsById_accountTransactionsById_transactionBody,
      response: { 200: 'Transaction' },
      detail: {
        tags: ['Banks'],
        summary: 'Edit a transaction meta-data',
        operationId:
          'putUsersById_userConnectionsById_connectionAccountsById_accountTransactionsById_transaction',
      },
    },
  )
  .get(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/transactions/:id_transaction/informations',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        UsersModel.getUsersById_userConnectionsById_connectionAccountsById_accountTransactionsById_transactionInformationsParams,
      query:
        UsersModel.getUsersById_userConnectionsById_connectionAccountsById_accountTransactionsById_transactionInformationsQuery,
      response: {
        200: UsersModel.getUsersById_userConnectionsById_connectionAccountsById_accountTransactionsById_transactionInformationsResponse200,
      },
      detail: {
        tags: ['Banks'],
        summary: 'List all arbitrary key-value pairs on a transaction',
        operationId:
          'getUsersById_userConnectionsById_connectionAccountsById_accountTransactionsById_transactionInformations',
      },
    },
  )
  .put(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/transactions/:id_transaction/informations',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        UsersModel.putUsersById_userConnectionsById_connectionAccountsById_accountTransactionsById_transactionInformationsParams,
      query:
        UsersModel.putUsersById_userConnectionsById_connectionAccountsById_accountTransactionsById_transactionInformationsQuery,
      response: { 200: 'TransactionInformation' },
      detail: {
        tags: ['Banks'],
        summary: 'Add or edit transaction arbitrary key-value pairs',
        operationId:
          'putUsersById_userConnectionsById_connectionAccountsById_accountTransactionsById_transactionInformations',
      },
    },
  )
  .delete(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/transactions/:id_transaction/informations',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        UsersModel.deleteUsersById_userConnectionsById_connectionAccountsById_accountTransactionsById_transactionInformationsParams,
      query:
        UsersModel.deleteUsersById_userConnectionsById_connectionAccountsById_accountTransactionsById_transactionInformationsQuery,
      response: { 200: 'TransactionInformation' },
      detail: {
        tags: ['Banks'],
        summary: 'Delete all arbitrary key-value pairs of a transaction',
        operationId:
          'deleteUsersById_userConnectionsById_connectionAccountsById_accountTransactionsById_transactionInformations',
      },
    },
  )
  .get(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/transactions/:id_transaction/informations/:id_information',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        UsersModel.getUsersById_userConnectionsById_connectionAccountsById_accountTransactionsById_transactionInformationsById_informationParams,
      query:
        UsersModel.getUsersById_userConnectionsById_connectionAccountsById_accountTransactionsById_transactionInformationsById_informationQuery,
      response: { 200: 'TransactionInformation' },
      detail: {
        tags: ['Banks'],
        summary: 'Get a particular arbitrary key-value pair on a transaction',
        operationId:
          'getUsersById_userConnectionsById_connectionAccountsById_accountTransactionsById_transactionInformationsById_information',
      },
    },
  )
  .delete(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/transactions/:id_transaction/informations/:id_information',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        UsersModel.deleteUsersById_userConnectionsById_connectionAccountsById_accountTransactionsById_transactionInformationsById_informationParams,
      query:
        UsersModel.deleteUsersById_userConnectionsById_connectionAccountsById_accountTransactionsById_transactionInformationsById_informationQuery,
      response: { 200: 'TransactionInformation' },
      detail: {
        tags: ['Banks'],
        summary: 'Delete a particular key-value pair on a transaction.',
        operationId:
          'deleteUsersById_userConnectionsById_connectionAccountsById_accountTransactionsById_transactionInformationsById_information',
      },
    },
  )
  .get(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/transactionsclusters',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        UsersModel.getUsersById_userConnectionsById_connectionAccountsById_accountTransactionsclustersParams,
      query:
        UsersModel.getUsersById_userConnectionsById_connectionAccountsById_accountTransactionsclustersQuery,
      response: {
        200: UsersModel.getUsersById_userConnectionsById_connectionAccountsById_accountTransactionsclustersResponse200,
      },
      detail: {
        tags: ['Banks'],
        summary: 'Get clustered transactions',
        operationId:
          'getUsersById_userConnectionsById_connectionAccountsById_accountTransactionsclusters',
      },
    },
  )
  .post(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/transactionsclusters',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        UsersModel.postUsersById_userConnectionsById_connectionAccountsById_accountTransactionsclustersParams,
      query:
        UsersModel.postUsersById_userConnectionsById_connectionAccountsById_accountTransactionsclustersQuery,
      response: { 200: 'TransactionsCluster' },
      detail: {
        tags: ['Banks'],
        summary: 'Create clustered transaction',
        description:
          'Form params : - next_date (date) required: Date of transaction - mean_amount (decimal) required: Mean Amount - wording (string) required: name of transaction - id_account (id) required: related account<br><br>',
        operationId:
          'postUsersById_userConnectionsById_connectionAccountsById_accountTransactionsclusters',
      },
    },
  )
  .put(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/transactionsclusters/:id_transactionscluster',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        UsersModel.putUsersById_userConnectionsById_connectionAccountsById_accountTransactionsclustersById_transactionsclusterParams,
      query:
        UsersModel.putUsersById_userConnectionsById_connectionAccountsById_accountTransactionsclustersById_transactionsclusterQuery,
      response: { 200: 'TransactionsCluster' },
      detail: {
        tags: ['Banks'],
        summary: 'Edit a clustered transaction',
        description:
          'Form params : - next_date (date): Date of transaction - mean_amount (decimal): Mean Amount - wording (string): name of transaction - id_account (id): related account - id_category (id): related category - enabled (bool): is enabled<br><br>',
        operationId:
          'putUsersById_userConnectionsById_connectionAccountsById_accountTransactionsclustersById_transactionscluster',
      },
    },
  )
  .delete(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/transactionsclusters/:id_transactionscluster',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        UsersModel.deleteUsersById_userConnectionsById_connectionAccountsById_accountTransactionsclustersById_transactionsclusterParams,
      query:
        UsersModel.deleteUsersById_userConnectionsById_connectionAccountsById_accountTransactionsclustersById_transactionsclusterQuery,
      response: { 200: 'TransactionsCluster' },
      detail: {
        tags: ['Banks'],
        summary: 'Delete a clustered transaction',
        operationId:
          'deleteUsersById_userConnectionsById_connectionAccountsById_accountTransactionsclustersById_transactionscluster',
      },
    },
  )
  .get('/users/:id_user/connections/:id_connection/informations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersById_userConnectionsById_connectionInformationsParams,
    query: UsersModel.getUsersById_userConnectionsById_connectionInformationsQuery,
    response: {
      200: UsersModel.getUsersById_userConnectionsById_connectionInformationsResponse200,
    },
    detail: {
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get connection additionnal informations',
      description: '<br><br>',
      operationId: 'getUsersById_userConnectionsById_connectionInformations',
    },
  })
  .get('/users/:id_user/connections/:id_connection/logs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersById_userConnectionsById_connectionLogsParams,
    query: UsersModel.getUsersById_userConnectionsById_connectionLogsQuery,
    response: { 200: UsersModel.getUsersById_userConnectionsById_connectionLogsResponse200 },
    detail: {
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get connection logs',
      description: 'Get logs about connections.<br><br>',
      operationId: 'getUsersById_userConnectionsById_connectionLogs',
    },
  })
  .get('/users/:id_user/connections/:id_connection/sources', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersById_userConnectionsById_connectionSourcesParams,
    query: UsersModel.getUsersById_userConnectionsById_connectionSourcesQuery,
    response: { 200: UsersModel.getUsersById_userConnectionsById_connectionSourcesResponse200 },
    detail: {
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get connection sources',
      operationId: 'getUsersById_userConnectionsById_connectionSources',
    },
  })
  .put(
    '/users/:id_user/connections/:id_connection/sources/:id_source',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: UsersModel.putUsersById_userConnectionsById_connectionSourcesById_sourceParams,
      query: UsersModel.putUsersById_userConnectionsById_connectionSourcesById_sourceQuery,
      body: UsersModel.putUsersById_userConnectionsById_connectionSourcesById_sourceBody,
      response: { 200: 'ConnectionSource' },
      detail: {
        tags: ['Connections', 'Banks', 'Providers'],
        summary: 'Update connection source',
        description:
          'This endpoint is used to enable a source or force a synchronization on it.<br><br>',
        operationId: 'putUsersById_userConnectionsById_connectionSourcesById_source',
      },
    },
  )
  .post(
    '/users/:id_user/connections/:id_connection/sources/:id_source',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: UsersModel.postUsersById_userConnectionsById_connectionSourcesById_sourceParams,
      query: UsersModel.postUsersById_userConnectionsById_connectionSourcesById_sourceQuery,
      body: UsersModel.postUsersById_userConnectionsById_connectionSourcesById_sourceBody,
      response: { 200: 'ConnectionSource' },
      detail: {
        tags: ['Connections', 'Banks', 'Providers'],
        summary: '"',
        description:
          'This endpoint is used to enable a source or force a synchronization on it.<br><br>',
        operationId: 'postUsersById_userConnectionsById_connectionSourcesById_source',
      },
    },
  )
  .delete(
    '/users/:id_user/connections/:id_connection/sources/:id_source',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: UsersModel.deleteUsersById_userConnectionsById_connectionSourcesById_sourceParams,
      query: UsersModel.deleteUsersById_userConnectionsById_connectionSourcesById_sourceQuery,
      response: { 200: 'ConnectionSource' },
      detail: {
        tags: ['Connections', 'Banks', 'Providers'],
        summary: 'Disable a connection source',
        description:
          'This will make it so the specified source will not be synchronized anymore.<br><br>',
        operationId: 'deleteUsersById_userConnectionsById_connectionSourcesById_source',
      },
    },
  )
  .get(
    '/users/:id_user/connections/:id_connection/transactionsclusters',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: UsersModel.getUsersById_userConnectionsById_connectionTransactionsclustersParams,
      query: UsersModel.getUsersById_userConnectionsById_connectionTransactionsclustersQuery,
      response: {
        200: UsersModel.getUsersById_userConnectionsById_connectionTransactionsclustersResponse200,
      },
      detail: {
        tags: ['Banks'],
        summary: 'Get clustered transactions',
        operationId: 'getUsersById_userConnectionsById_connectionTransactionsclusters',
      },
    },
  )
  .post(
    '/users/:id_user/connections/:id_connection/transactionsclusters',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: UsersModel.postUsersById_userConnectionsById_connectionTransactionsclustersParams,
      query: UsersModel.postUsersById_userConnectionsById_connectionTransactionsclustersQuery,
      response: { 200: 'TransactionsCluster' },
      detail: {
        tags: ['Banks'],
        summary: 'Create clustered transaction',
        description:
          'Form params : - next_date (date) required: Date of transaction - mean_amount (decimal) required: Mean Amount - wording (string) required: name of transaction - id_account (id) required: related account<br><br>',
        operationId: 'postUsersById_userConnectionsById_connectionTransactionsclusters',
      },
    },
  )
  .put(
    '/users/:id_user/connections/:id_connection/transactionsclusters/:id_transactionscluster',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        UsersModel.putUsersById_userConnectionsById_connectionTransactionsclustersById_transactionsclusterParams,
      query:
        UsersModel.putUsersById_userConnectionsById_connectionTransactionsclustersById_transactionsclusterQuery,
      response: { 200: 'TransactionsCluster' },
      detail: {
        tags: ['Banks'],
        summary: 'Edit a clustered transaction',
        description:
          'Form params : - next_date (date): Date of transaction - mean_amount (decimal): Mean Amount - wording (string): name of transaction - id_account (id): related account - id_category (id): related category - enabled (bool): is enabled<br><br>',
        operationId:
          'putUsersById_userConnectionsById_connectionTransactionsclustersById_transactionscluster',
      },
    },
  )
  .delete(
    '/users/:id_user/connections/:id_connection/transactionsclusters/:id_transactionscluster',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        UsersModel.deleteUsersById_userConnectionsById_connectionTransactionsclustersById_transactionsclusterParams,
      query:
        UsersModel.deleteUsersById_userConnectionsById_connectionTransactionsclustersById_transactionsclusterQuery,
      response: { 200: 'TransactionsCluster' },
      detail: {
        tags: ['Banks'],
        summary: 'Delete a clustered transaction',
        operationId:
          'deleteUsersById_userConnectionsById_connectionTransactionsclustersById_transactionscluster',
      },
    },
  )
  .get('/users/:id_user/forecast', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersById_userForecastParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Banks', 'PFM'],
      summary: 'Get forecast',
      operationId: 'getUsersById_userForecast',
    },
  })
  .get('/users/:id_user/logs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersById_userLogsParams,
    query: UsersModel.getUsersById_userLogsQuery,
    response: { 200: UsersModel.getUsersById_userLogsResponse200 },
    detail: {
      tags: ['Connections', 'Banks', 'Providers'],
      summary: 'Get connection logs',
      description: 'Get logs about connections.<br><br>',
      operationId: 'getUsersById_userLogs',
    },
  })
  .get('/users/:id_user/profiles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersById_userProfilesParams,
    query: UsersModel.getUsersById_userProfilesQuery,
    response: { 200: UsersModel.getUsersById_userProfilesResponse200 },
    detail: {
      tags: ['Users management', 'PFM'],
      summary: 'Get profiles',
      operationId: 'getUsersById_userProfiles',
    },
  })
  .get('/users/:id_user/profiles/main', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersById_userProfilesMainParams,
    query: UsersModel.getUsersById_userProfilesMainQuery,
    response: { 200: 'Profile' },
    detail: {
      tags: ['Users management', 'PFM'],
      summary: 'Get the main profile',
      operationId: 'getUsersById_userProfilesMain',
    },
  })
  .get('/users/:id_user/profiles/:id_profile', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersById_userProfilesById_profileParams,
    query: UsersModel.getUsersById_userProfilesById_profileQuery,
    response: { 200: 'Profile' },
    detail: {
      tags: ['Users management', 'PFM'],
      summary: 'Get a profile',
      operationId: 'getUsersById_userProfilesById_profile',
    },
  })
  .post('/users/:id_user/token', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.postUsersById_userTokenParams,
    body: UsersModel.postUsersById_userTokenBody,
    response: { 200: UsersModel.postUsersById_userTokenResponse200 },
    detail: {
      tags: ['Users management', 'Authentication'],
      summary: 'Create a token',
      description: 'Create an access_token for this user and get it.<br><br>',
      operationId: 'postUsersById_userToken',
    },
  })
  .get('/users/:id_user/transactionsclusters', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersById_userTransactionsclustersParams,
    query: UsersModel.getUsersById_userTransactionsclustersQuery,
    response: { 200: UsersModel.getUsersById_userTransactionsclustersResponse200 },
    detail: {
      tags: ['Banks'],
      summary: 'Get clustered transactions',
      operationId: 'getUsersById_userTransactionsclusters',
    },
  })
  .post('/users/:id_user/transactionsclusters', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.postUsersById_userTransactionsclustersParams,
    query: UsersModel.postUsersById_userTransactionsclustersQuery,
    response: { 200: 'TransactionsCluster' },
    detail: {
      tags: ['Banks'],
      summary: 'Create clustered transaction',
      description:
        'Form params : - next_date (date) required: Date of transaction - mean_amount (decimal) required: Mean Amount - wording (string) required: name of transaction - id_account (id) required: related account<br><br>',
      operationId: 'postUsersById_userTransactionsclusters',
    },
  })
  .put('/users/:id_user/transactionsclusters/:id_transactionscluster', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.putUsersById_userTransactionsclustersById_transactionsclusterParams,
    query: UsersModel.putUsersById_userTransactionsclustersById_transactionsclusterQuery,
    response: { 200: 'TransactionsCluster' },
    detail: {
      tags: ['Banks'],
      summary: 'Edit a clustered transaction',
      description:
        'Form params : - next_date (date): Date of transaction - mean_amount (decimal): Mean Amount - wording (string): name of transaction - id_account (id): related account - id_category (id): related category - enabled (bool): is enabled<br><br>',
      operationId: 'putUsersById_userTransactionsclustersById_transactionscluster',
    },
  })
  .delete(
    '/users/:id_user/transactionsclusters/:id_transactionscluster',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: UsersModel.deleteUsersById_userTransactionsclustersById_transactionsclusterParams,
      query: UsersModel.deleteUsersById_userTransactionsclustersById_transactionsclusterQuery,
      response: { 200: 'TransactionsCluster' },
      detail: {
        tags: ['Banks'],
        summary: 'Delete a clustered transaction',
        operationId: 'deleteUsersById_userTransactionsclustersById_transactionscluster',
      },
    },
  )
