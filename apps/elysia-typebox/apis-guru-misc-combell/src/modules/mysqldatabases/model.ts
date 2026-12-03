import { t, type UnwrapSchema } from 'elysia'
import { MySqlDatabaseSchema, MySqlUserSchema } from '../../components/schemas'

export const MysqldatabasesModel = {
  GetMySqlDatabasesQuery: t.Object({
    skip: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of items to skip in the resultset.',
      }),
    ),
    take: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
      }),
    ),
  }),
  GetMySqlDatabasesResponse200: t.Array(MySqlDatabaseSchema),
  GetMySqlDatabaseParams: t.Object({ databaseName: t.String() }),
  GetMySqlDatabaseQuery: t.Object({ database_name: t.String() }),
  DeleteDatabaseParams: t.Object({ databaseName: t.String() }),
  DeleteDatabaseQuery: t.Object({
    database_name: t.String({ description: 'Name of the database.' }),
  }),
  GetDatabaseUsersParams: t.Object({ databaseName: t.String() }),
  GetDatabaseUsersQuery: t.Object({
    database_name: t.String({ description: 'Name of the database.' }),
  }),
  GetDatabaseUsersResponse200: t.Array(MySqlUserSchema),
  CreateMySqlUserParams: t.Object({ databaseName: t.String() }),
  CreateMySqlUserQuery: t.Object({
    database_name: t.String({ description: 'Name of the database.' }),
  }),
  DeleteDatabaseUserParams: t.Object({ databaseName: t.String(), userName: t.String() }),
  DeleteDatabaseUserQuery: t.Object({
    database_name: t.String({ description: 'Name of the database.' }),
    user_name: t.String({ description: 'Name of the user.' }),
  }),
  ChangeDatabaseUserPasswordParams: t.Object({ databaseName: t.String(), userName: t.String() }),
  ChangeDatabaseUserPasswordQuery: t.Object({
    database_name: t.String({ description: 'Name of the database.' }),
    user_name: t.String({ description: 'Name of the user.' }),
  }),
  ChangeDatabaseUserStatusParams: t.Object({ databaseName: t.String(), userName: t.String() }),
  ChangeDatabaseUserStatusQuery: t.Object({
    database_name: t.String({ description: 'Name of the database.' }),
    user_name: t.String({ description: 'Name of the user.' }),
  }),
} as const

export type MysqldatabasesModel = {
  [k in keyof typeof MysqldatabasesModel]: UnwrapSchema<(typeof MysqldatabasesModel)[k]>
}
