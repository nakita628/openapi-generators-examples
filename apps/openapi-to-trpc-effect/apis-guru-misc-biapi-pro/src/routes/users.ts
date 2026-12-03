import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.annotate({ description: 'total number of results' }),
          ),
          users: Schema.Array(UserSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id_user: Schema.String, expand: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id_user: Schema.String, expand: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserAccountTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id_user: Schema.String, expand: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accounttypes: Schema.Array(AccountTypeSchema),
          total: Schema.optionalKey(
            Schema.Number.annotate({ description: 'total number of results' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserAccountTypesIdAccountType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_user: Schema.String,
          id_account_type: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserAccountsIdAccountCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id_user: Schema.String, id_account: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserAccountsIdAccountTransactionsclusters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_user: Schema.String,
          id_account: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.annotate({ description: 'total number of results' }),
          ),
          transactionsclusters: Schema.Array(TransactionsClusterSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserAccountsIdAccountTransactionsclusters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_user: Schema.String,
          id_account: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransactionsClusterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdUserAccountsIdAccountTransactionsclustersIdTransactionscluster: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_user: Schema.String,
          id_account: Schema.Number.check(Schema.isInt()),
          id_transactionscluster: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransactionsClusterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUserAccountsIdAccountTransactionsclustersIdTransactionscluster: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_user: Schema.String,
          id_account: Schema.Number.check(Schema.isInt()),
          id_transactionscluster: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransactionsClusterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserAlerts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id_user: Schema.String, expand: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alerts: Schema.Array(AlertSchema),
          total: Schema.optionalKey(
            Schema.Number.annotate({ description: 'total number of results' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserCategories: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id_user: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserCategoriesFull: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id_user: Schema.String, expand: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categorys: Schema.Array(CategorySchema),
          total: Schema.optionalKey(
            Schema.Number.annotate({ description: 'total number of results' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserCategoriesFull: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id_user: Schema.String, expand: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CategorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdUserCategoriesFullIdFull: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_user: Schema.String,
          id_full: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CategorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUserCategoriesFullIdFull: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_user: Schema.String,
          id_full: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CategorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id_user: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({}), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(Schema.makeFilter((input) => ['biapi.last_push'].every((key) => key in input))),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id_user: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUserConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id_user: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id_user: Schema.String, expand: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connections: Schema.Array(ConnectionSchema),
          total: Schema.optionalKey(
            Schema.Number.annotate({ description: 'total number of results' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_user: Schema.String,
          source: Schema.optionalKey(Schema.String),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUserConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id_user: Schema.String, expand: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdUserConnectionsIdConnection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_user: Schema.String,
          id_connection: Schema.Number.check(Schema.isInt()),
          last_update: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          background: Schema.optionalKey(Schema.Boolean),
          psu_requested: Schema.optionalKey(Schema.Boolean),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserConnectionsIdConnection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_user: Schema.String,
          id_connection: Schema.Number.check(Schema.isInt()),
          background: Schema.optionalKey(Schema.Boolean),
          psu_requested: Schema.optionalKey(Schema.Boolean),
          refresh_psd2_auth: Schema.optionalKey(Schema.Boolean),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUserConnectionsIdConnection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_user: Schema.String,
          id_connection: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConnectionsIdConnectionAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_user: Schema.String,
          id_connection: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accounts: Schema.Array(AccountSchema),
          total: Schema.optionalKey(
            Schema.Number.annotate({ description: 'total number of results' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdUserConnectionsIdConnectionAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_user: Schema.String,
          id_connection: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserConnectionsIdConnectionAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_user: Schema.String,
          id_connection: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUserConnectionsIdConnectionAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_user: Schema.String,
          id_connection: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdUserConnectionsIdConnectionAccountsIdAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_user: Schema.String,
          id_connection: Schema.Number.check(Schema.isInt()),
          id_account: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUserConnectionsIdConnectionAccountsIdAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_user: Schema.String,
          id_connection: Schema.Number.check(Schema.isInt()),
          id_account: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_user: Schema.String,
          id_connection: Schema.Number.check(Schema.isInt()),
          id_account: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountDelta: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_user: Schema.String,
          id_connection: Schema.Number.check(Schema.isInt()),
          id_account: Schema.Number.check(Schema.isInt()),
          min_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          max_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          period: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_user: Schema.String,
          id_connection: Schema.Number.check(Schema.isInt()),
          id_account: Schema.Number.check(Schema.isInt()),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          min_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          max_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountlogs: Schema.Array(AccountLogSchema),
          total: Schema.optionalKey(
            Schema.Number.annotate({ description: 'total number of results' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountSources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_user: Schema.String,
          id_connection: Schema.Number.check(Schema.isInt()),
          id_account: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sources: Schema.Array(ConnectionSourceSchema),
          total: Schema.optionalKey(
            Schema.Number.annotate({ description: 'total number of results' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_user: Schema.String,
          id_connection: Schema.Number.check(Schema.isInt()),
          id_account: Schema.Number.check(Schema.isInt()),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          min_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          max_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          income: Schema.optionalKey(Schema.Boolean),
          deleted: Schema.optionalKey(Schema.Boolean),
          all: Schema.optionalKey(Schema.Boolean),
          last_update: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          wording: Schema.optionalKey(Schema.String),
          min_value: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          max_value: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          search: Schema.optionalKey(Schema.String),
          value: Schema.optionalKey(Schema.String),
          id_category: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.annotate({ description: 'total number of results' }),
          ),
          transactions: Schema.Array(TransactionSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_user: Schema.String,
          id_connection: Schema.Number.check(Schema.isInt()),
          id_account: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransactionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_user: Schema.String,
          id_connection: Schema.Number.check(Schema.isInt()),
          id_account: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransactionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransaction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_user: Schema.String,
          id_connection: Schema.Number.check(Schema.isInt()),
          id_account: Schema.Number.check(Schema.isInt()),
          id_transaction: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransactionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformations:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            id_user: Schema.String,
            id_connection: Schema.Number.check(Schema.isInt()),
            id_account: Schema.Number.check(Schema.isInt()),
            id_transaction: Schema.Number.check(Schema.isInt()),
            expand: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            total: Schema.optionalKey(
              Schema.Number.annotate({ description: 'total number of results' }),
            ),
            transactioninformations: Schema.Array(TransactionInformationSchema),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformations:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            id_user: Schema.String,
            id_connection: Schema.Number.check(Schema.isInt()),
            id_account: Schema.Number.check(Schema.isInt()),
            id_transaction: Schema.Number.check(Schema.isInt()),
            expand: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(TransactionInformationSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformations:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            id_user: Schema.String,
            id_connection: Schema.Number.check(Schema.isInt()),
            id_account: Schema.Number.check(Schema.isInt()),
            id_transaction: Schema.Number.check(Schema.isInt()),
            expand: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(TransactionInformationSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsIdInformation:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            id_user: Schema.String,
            id_connection: Schema.Number.check(Schema.isInt()),
            id_account: Schema.Number.check(Schema.isInt()),
            id_transaction: Schema.Number.check(Schema.isInt()),
            id_information: Schema.Number.check(Schema.isInt()),
            expand: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(TransactionInformationSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsIdTransactionInformationsIdInformation:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            id_user: Schema.String,
            id_connection: Schema.Number.check(Schema.isInt()),
            id_account: Schema.Number.check(Schema.isInt()),
            id_transaction: Schema.Number.check(Schema.isInt()),
            id_information: Schema.Number.check(Schema.isInt()),
            expand: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(TransactionInformationSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclusters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_user: Schema.String,
          id_connection: Schema.Number.check(Schema.isInt()),
          id_account: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.annotate({ description: 'total number of results' }),
          ),
          transactionsclusters: Schema.Array(TransactionsClusterSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclusters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_user: Schema.String,
          id_connection: Schema.Number.check(Schema.isInt()),
          id_account: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransactionsClusterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersIdTransactionscluster:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            id_user: Schema.String,
            id_connection: Schema.Number.check(Schema.isInt()),
            id_account: Schema.Number.check(Schema.isInt()),
            id_transactionscluster: Schema.Number.check(Schema.isInt()),
            expand: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(TransactionsClusterSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteUsersIdUserConnectionsIdConnectionAccountsIdAccountTransactionsclustersIdTransactionscluster:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            id_user: Schema.String,
            id_connection: Schema.Number.check(Schema.isInt()),
            id_account: Schema.Number.check(Schema.isInt()),
            id_transactionscluster: Schema.Number.check(Schema.isInt()),
            expand: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(TransactionsClusterSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getUsersIdUserConnectionsIdConnectionInformations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_user: Schema.String,
          id_connection: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connections: Schema.Array(ConnectionSchema),
          total: Schema.optionalKey(
            Schema.Number.annotate({ description: 'total number of results' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConnectionsIdConnectionLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_user: Schema.Number.check(Schema.isInt()),
          id_connection: Schema.Number.check(Schema.isInt()),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          min_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          max_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          period: Schema.optionalKey(Schema.String),
          id_connector: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          connector_uuid: Schema.optionalKey(Schema.String),
          error: Schema.optionalKey(Schema.String),
          id_source: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          id_max: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectionlogs: Schema.Array(ConnectionLogSchema),
          total: Schema.optionalKey(
            Schema.Number.annotate({ description: 'total number of results' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConnectionsIdConnectionSources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_user: Schema.String,
          id_connection: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sources: Schema.Array(ConnectionSourceSchema),
          total: Schema.optionalKey(
            Schema.Number.annotate({ description: 'total number of results' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdUserConnectionsIdConnectionSourcesIdSource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_user: Schema.String,
          id_connection: Schema.Number.check(Schema.isInt()),
          id_source: Schema.Number.check(Schema.isInt()),
          background: Schema.optionalKey(Schema.Boolean),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectionSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserConnectionsIdConnectionSourcesIdSource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_user: Schema.String,
          id_connection: Schema.Number.check(Schema.isInt()),
          id_source: Schema.Number.check(Schema.isInt()),
          background: Schema.optionalKey(Schema.Boolean),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectionSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUserConnectionsIdConnectionSourcesIdSource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_user: Schema.String,
          id_connection: Schema.Number.check(Schema.isInt()),
          id_source: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectionSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserConnectionsIdConnectionTransactionsclusters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_user: Schema.String,
          id_connection: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.annotate({ description: 'total number of results' }),
          ),
          transactionsclusters: Schema.Array(TransactionsClusterSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserConnectionsIdConnectionTransactionsclusters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_user: Schema.String,
          id_connection: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransactionsClusterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdUserConnectionsIdConnectionTransactionsclustersIdTransactionscluster: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_user: Schema.String,
          id_connection: Schema.Number.check(Schema.isInt()),
          id_transactionscluster: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransactionsClusterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUserConnectionsIdConnectionTransactionsclustersIdTransactionscluster: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_user: Schema.String,
          id_connection: Schema.Number.check(Schema.isInt()),
          id_transactionscluster: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransactionsClusterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserForecast: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id_user: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_user: Schema.Number.check(Schema.isInt()),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          min_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          max_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          period: Schema.optionalKey(Schema.String),
          id_connection: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          id_connector: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          connector_uuid: Schema.optionalKey(Schema.String),
          error: Schema.optionalKey(Schema.String),
          id_source: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          id_max: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectionlogs: Schema.Array(ConnectionLogSchema),
          total: Schema.optionalKey(
            Schema.Number.annotate({ description: 'total number of results' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id_user: Schema.String, expand: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profiles: Schema.Array(ProfileSchema),
          total: Schema.optionalKey(
            Schema.Number.annotate({ description: 'total number of results' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserProfilesMain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id_user: Schema.String, expand: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProfileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserProfilesIdProfile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_user: Schema.String,
          id_profile: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProfileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserToken: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id_user: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({}), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(Schema.makeFilter((input) => ['token'].every((key) => key in input))),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdUserTransactionsclusters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id_user: Schema.String, expand: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.annotate({ description: 'total number of results' }),
          ),
          transactionsclusters: Schema.Array(TransactionsClusterSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdUserTransactionsclusters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id_user: Schema.String, expand: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransactionsClusterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdUserTransactionsclustersIdTransactionscluster: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_user: Schema.String,
          id_transactionscluster: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransactionsClusterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdUserTransactionsclustersIdTransactionscluster: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_user: Schema.String,
          id_transactionscluster: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransactionsClusterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
