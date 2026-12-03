import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ExecuteSqlResponseSchema } from '../components'

const t = initTRPC.create()

export const ExecuteSqlRouter = t.router({
  postExecuteSql: t.procedure
    .input(
      type({
        dbClusterOrInstanceArn: type('string')
          .narrow((data, ctx) => [...data].length >= 11 || ctx.mustBe('at least 11 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The ARN of the Aurora Serverless DB cluster.'),
        awsSecretStoreArn: type('string')
          .narrow((data, ctx) => [...data].length >= 11 || ctx.mustBe('at least 11 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            '<p>The Amazon Resource Name (ARN) of the secret that enables access to the DB cluster. Enter the database user name and password for the credentials in the secret.</p> <p>For information about creating the secret, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/create_database_secret.html">Create a database secret</a>.</p>',
          ),
        sqlStatements: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
          )
          .describe(
            '<p>One or more SQL statements to run on the DB cluster.</p> <p>You can separate SQL statements from each other with a semicolon (;). Any valid SQL statement is permitted, including data definition, data manipulation, and commit statements. </p>',
          ),
        'database?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name of the database.'),
        'schema?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name of the database schema.'),
      }),
    )
    .output(ExecuteSqlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
