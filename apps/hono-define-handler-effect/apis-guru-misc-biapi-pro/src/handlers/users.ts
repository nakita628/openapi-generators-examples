import { Hono } from 'hono'
import {
  getUsersHandler,
  getUsersIdUserHandler,
  deleteUsersIdUserHandler,
  getUsersIdUserAccountTypesHandler,
  getUsersIdUserAccountTypesIdAccountTypeHandler,
  getUsersIdUserAccountsIdAccountCategoriesHandler,
  getUsersIdUserAccountsIdAccountTransactionsclustersHandler,
  postUsersIdUserAccountsIdAccountTransactionsclustersHandler,
  putUsersIdUserAccountsIdAccountTransactionsclustersIdTransactionsclusterHandler,
  deleteUsersIdUserAccountsIdAccountTransactionsclustersIdTransactionsclusterHandler,
  getUsersIdUserAlertsHandler,
  getUsersIdUserCategoriesHandler,
  getUsersIdUserCategoriesFullHandler,
  postUsersIdUserCategoriesFullHandler,
  putUsersIdUserCategoriesFullIdFullHandler,
  deleteUsersIdUserCategoriesFullIdFullHandler,
  getUsersIdUserConfigHandler,
  postUsersIdUserConfigHandler,
  deleteUsersIdUserConfigHandler,
  getUsersIdUserConnectionsHandler,
  postUsersIdUserConnectionsHandler,
  deleteUsersIdUserConnectionsHandler,
  putUsersIdUserConnectionsIdConnectionHandler,
  postUsersIdUserConnectionsIdConnectionHandler,
  deleteUsersIdUserConnectionsIdConnectionHandler,
  getUsersIdUserConnectionsIdConnectionAccountsHandler,
  putUsersIdUserConnectionsIdConnectionAccountsHandler,
  postUsersIdUserConnectionsIdConnectionAccountsHandler,
  deleteUsersIdUserConnectionsIdConnectionAccountsHandler,
  putUsersIdUserConnectionsIdConnectionAccountsIdAccountHandler,
  deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountHandler,
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountCategoriesHandler,
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountDeltaHandler,
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountLogsHandler,
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountSourcesHandler,
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsHandler,
  postUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsHandler,
  deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsHandler,
  putUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionHandler,
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsHandler,
  putUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsHandler,
  deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsHandler,
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsIdInformationHandler,
  deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsIdInformationHandler,
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersHandler,
  postUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersHandler,
  putUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersIdTransactionsclusterHandler,
  deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersIdTransactionsclusterHandler,
  getUsersIdUserConnectionsIdConnectionInformationsHandler,
  getUsersIdUserConnectionsIdConnectionLogsHandler,
  getUsersIdUserConnectionsIdConnectionSourcesHandler,
  putUsersIdUserConnectionsIdConnectionSourcesIdSourceHandler,
  postUsersIdUserConnectionsIdConnectionSourcesIdSourceHandler,
  deleteUsersIdUserConnectionsIdConnectionSourcesIdSourceHandler,
  getUsersIdUserConnectionsIdConnectionTransactionsclustersHandler,
  postUsersIdUserConnectionsIdConnectionTransactionsclustersHandler,
  putUsersIdUserConnectionsIdConnectionTransactionsclustersIdTransactionsclusterHandler,
  deleteUsersIdUserConnectionsIdConnectionTransactionsclustersIdTransactionsclusterHandler,
  getUsersIdUserForecastHandler,
  getUsersIdUserLogsHandler,
  getUsersIdUserProfilesHandler,
  getUsersIdUserProfilesMainHandler,
  getUsersIdUserProfilesIdProfileHandler,
  postUsersIdUserTokenHandler,
  getUsersIdUserTransactionsclustersHandler,
  postUsersIdUserTransactionsclustersHandler,
  putUsersIdUserTransactionsclustersIdTransactionsclusterHandler,
  deleteUsersIdUserTransactionsclustersIdTransactionsclusterHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users',
    getUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id_user',
    getUsersIdUserHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:id_user',
    deleteUsersIdUserHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id_user/account_types',
    getUsersIdUserAccountTypesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id_user/account_types/:id_account_type',
    getUsersIdUserAccountTypesIdAccountTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id_user/accounts/:id_account/categories',
    getUsersIdUserAccountsIdAccountCategoriesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id_user/accounts/:id_account/transactionsclusters',
    getUsersIdUserAccountsIdAccountTransactionsclustersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:id_user/accounts/:id_account/transactionsclusters',
    postUsersIdUserAccountsIdAccountTransactionsclustersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:id_user/accounts/:id_account/transactionsclusters/:id_transactionscluster',
    putUsersIdUserAccountsIdAccountTransactionsclustersIdTransactionsclusterHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/users/:id_user/accounts/:id_account/transactionsclusters/:id_transactionscluster',
    deleteUsersIdUserAccountsIdAccountTransactionsclustersIdTransactionsclusterHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/users/:id_user/alerts',
    getUsersIdUserAlertsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id_user/categories',
    getUsersIdUserCategoriesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id_user/categories/full',
    getUsersIdUserCategoriesFullHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:id_user/categories/full',
    postUsersIdUserCategoriesFullHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:id_user/categories/full/:id_full',
    putUsersIdUserCategoriesFullIdFullHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:id_user/categories/full/:id_full',
    deleteUsersIdUserCategoriesFullIdFullHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id_user/config',
    getUsersIdUserConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:id_user/config',
    postUsersIdUserConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:id_user/config',
    deleteUsersIdUserConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id_user/connections',
    getUsersIdUserConnectionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:id_user/connections',
    postUsersIdUserConnectionsHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:id_user/connections',
    deleteUsersIdUserConnectionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:id_user/connections/:id_connection',
    putUsersIdUserConnectionsIdConnectionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:id_user/connections/:id_connection',
    postUsersIdUserConnectionsIdConnectionHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:id_user/connections/:id_connection',
    deleteUsersIdUserConnectionsIdConnectionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id_user/connections/:id_connection/accounts',
    getUsersIdUserConnectionsIdConnectionAccountsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:id_user/connections/:id_connection/accounts',
    putUsersIdUserConnectionsIdConnectionAccountsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:id_user/connections/:id_connection/accounts',
    postUsersIdUserConnectionsIdConnectionAccountsHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:id_user/connections/:id_connection/accounts',
    deleteUsersIdUserConnectionsIdConnectionAccountsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:id_user/connections/:id_connection/accounts/:id_account',
    putUsersIdUserConnectionsIdConnectionAccountsIdAccountHandler(
      async (c, { param, query, form }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/users/:id_user/connections/:id_connection/accounts/:id_account',
    deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/categories',
    getUsersIdUserConnectionsIdConnectionAccountsIdAccountCategoriesHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/delta',
    getUsersIdUserConnectionsIdConnectionAccountsIdAccountDeltaHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/logs',
    getUsersIdUserConnectionsIdConnectionAccountsIdAccountLogsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/sources',
    getUsersIdUserConnectionsIdConnectionAccountsIdAccountSourcesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/transactions',
    getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/transactions',
    postUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsHandler(
      async (c, { param, query, form }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/transactions',
    deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/transactions/:id_transaction',
    putUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionHandler(
      async (c, { param, query, form }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/transactions/:id_transaction/informations',
    getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/transactions/:id_transaction/informations',
    putUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/transactions/:id_transaction/informations',
    deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/transactions/:id_transaction/informations/:id_information',
    getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsIdInformationHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/transactions/:id_transaction/informations/:id_information',
    deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsIdInformationHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/transactionsclusters',
    getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/transactionsclusters',
    postUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/transactionsclusters/:id_transactionscluster',
    putUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersIdTransactionsclusterHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/users/:id_user/connections/:id_connection/accounts/:id_account/transactionsclusters/:id_transactionscluster',
    deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersIdTransactionsclusterHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/users/:id_user/connections/:id_connection/informations',
    getUsersIdUserConnectionsIdConnectionInformationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id_user/connections/:id_connection/logs',
    getUsersIdUserConnectionsIdConnectionLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id_user/connections/:id_connection/sources',
    getUsersIdUserConnectionsIdConnectionSourcesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:id_user/connections/:id_connection/sources/:id_source',
    putUsersIdUserConnectionsIdConnectionSourcesIdSourceHandler(
      async (c, { param, query, form }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/users/:id_user/connections/:id_connection/sources/:id_source',
    postUsersIdUserConnectionsIdConnectionSourcesIdSourceHandler(
      async (c, { param, query, form }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/users/:id_user/connections/:id_connection/sources/:id_source',
    deleteUsersIdUserConnectionsIdConnectionSourcesIdSourceHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/users/:id_user/connections/:id_connection/transactionsclusters',
    getUsersIdUserConnectionsIdConnectionTransactionsclustersHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/users/:id_user/connections/:id_connection/transactionsclusters',
    postUsersIdUserConnectionsIdConnectionTransactionsclustersHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/users/:id_user/connections/:id_connection/transactionsclusters/:id_transactionscluster',
    putUsersIdUserConnectionsIdConnectionTransactionsclustersIdTransactionsclusterHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/users/:id_user/connections/:id_connection/transactionsclusters/:id_transactionscluster',
    deleteUsersIdUserConnectionsIdConnectionTransactionsclustersIdTransactionsclusterHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/users/:id_user/forecast',
    getUsersIdUserForecastHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id_user/logs',
    getUsersIdUserLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id_user/profiles',
    getUsersIdUserProfilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id_user/profiles/main',
    getUsersIdUserProfilesMainHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id_user/profiles/:id_profile',
    getUsersIdUserProfilesIdProfileHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:id_user/token',
    postUsersIdUserTokenHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id_user/transactionsclusters',
    getUsersIdUserTransactionsclustersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:id_user/transactionsclusters',
    postUsersIdUserTransactionsclustersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:id_user/transactionsclusters/:id_transactionscluster',
    putUsersIdUserTransactionsclustersIdTransactionsclusterHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/users/:id_user/transactionsclusters/:id_transactionscluster',
    deleteUsersIdUserTransactionsclustersIdTransactionsclusterHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
