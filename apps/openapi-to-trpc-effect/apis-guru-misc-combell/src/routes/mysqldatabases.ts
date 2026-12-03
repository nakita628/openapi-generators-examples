import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateMySqlDatabaseSchema, MySqlDatabaseSchema, MySqlUserSchema } from '../components'

const t = initTRPC.create()

export const mysqldatabasesRouter = t.router({
  getMysqldatabases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The number of items to skip in the resultset.',
            }),
          ),
          take: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The number of items to return in the resultset. The returned count can be equal or less than this number.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MySqlDatabaseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMysqldatabases: t.procedure
    .input(Schema.toStandardSchemaV1(CreateMySqlDatabaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMysqldatabasesDatabaseName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ database_name: Schema.String, databaseName: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MySqlDatabaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMysqldatabasesDatabaseName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          database_name: Schema.String.annotate({ description: 'Name of the database.' }),
          databaseName: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMysqldatabasesDatabaseNameUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          database_name: Schema.String.annotate({ description: 'Name of the database.' }),
          databaseName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MySqlUserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMysqldatabasesDatabaseNameUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          database_name: Schema.String.annotate({ description: 'Name of the database.' }),
          databaseName: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'User name<br />\r\nUser names have to adhere to following rules:<br /><ul><li>Between 2-14 characters.</li><li>Must be a mix of letters and/or digits.</li><li>Must be lower cased.</li><li>Cannot contain spaces.</li></ul>',
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMysqldatabasesDatabaseNameUsersUserName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          database_name: Schema.String.annotate({ description: 'Name of the database.' }),
          user_name: Schema.String.annotate({ description: 'Name of the user.' }),
          databaseName: Schema.String,
          userName: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMysqldatabasesDatabaseNameUsersUserNamePassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          database_name: Schema.String.annotate({ description: 'Name of the database.' }),
          user_name: Schema.String.annotate({ description: 'Name of the user.' }),
          databaseName: Schema.String,
          userName: Schema.String,
          password: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMysqldatabasesDatabaseNameUsersUserNameStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          database_name: Schema.String.annotate({ description: 'Name of the database.' }),
          user_name: Schema.String.annotate({ description: 'Name of the user.' }),
          databaseName: Schema.String,
          userName: Schema.String,
          enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Enabled' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
