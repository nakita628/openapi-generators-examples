import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CreateMySqlDatabaseSchema, MySqlDatabaseSchema, MySqlUserSchema } from '../components'

const t = initTRPC.create()

export const mysqldatabasesRouter = t.router({
  getMysqldatabases: t.procedure
    .input(
      type({
        'skip?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The number of items to skip in the resultset.',
        ),
        'take?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
        ),
      }),
    )
    .output(type(MySqlDatabaseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMysqldatabases: t.procedure.input(CreateMySqlDatabaseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMysqldatabasesDatabaseName: t.procedure
    .input(type({ database_name: 'string', databaseName: 'string' }))
    .output(MySqlDatabaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMysqldatabasesDatabaseName: t.procedure
    .input(
      type({
        database_name: type('string').describe('Name of the database.'),
        databaseName: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMysqldatabasesDatabaseNameUsers: t.procedure
    .input(
      type({
        database_name: type('string').describe('Name of the database.'),
        databaseName: 'string',
      }),
    )
    .output(type(MySqlUserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMysqldatabasesDatabaseNameUsers: t.procedure
    .input(
      type({
        database_name: type('string').describe('Name of the database.'),
        databaseName: 'string',
        'name?': type('string').describe(
          'User name<br />\r\nUser names have to adhere to following rules:<br /><ul><li>Between 2-14 characters.</li><li>Must be a mix of letters and/or digits.</li><li>Must be lower cased.</li><li>Cannot contain spaces.</li></ul>',
        ),
        'password?': type('string').describe(
          'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMysqldatabasesDatabaseNameUsersUserName: t.procedure
    .input(
      type({
        database_name: type('string').describe('Name of the database.'),
        user_name: type('string').describe('Name of the user.'),
        databaseName: 'string',
        userName: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMysqldatabasesDatabaseNameUsersUserNamePassword: t.procedure
    .input(
      type({
        database_name: type('string').describe('Name of the database.'),
        user_name: type('string').describe('Name of the user.'),
        databaseName: 'string',
        userName: 'string',
        'password?': type('string').describe(
          'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMysqldatabasesDatabaseNameUsersUserNameStatus: t.procedure
    .input(
      type({
        database_name: type('string').describe('Name of the database.'),
        user_name: type('string').describe('Name of the user.'),
        databaseName: 'string',
        userName: 'string',
        'enabled?': type('boolean').describe('Enabled'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
