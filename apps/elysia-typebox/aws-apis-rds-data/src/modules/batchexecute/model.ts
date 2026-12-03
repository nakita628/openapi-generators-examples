import { t, type UnwrapSchema } from 'elysia'
import { SqlParametersListSchema } from '../../components/schemas'

export const BatchexecuteModel = {
  BatchExecuteStatementHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchExecuteStatementBody: t.Object({
    resourceArn: t.String({
      minLength: 11,
      maxLength: 100,
      description: 'The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.',
    }),
    secretArn: t.String({
      minLength: 11,
      maxLength: 100,
      description:
        '<p>The ARN of the secret that enables access to the DB cluster. Enter the database user name and password for the credentials in the secret.</p> <p>For information about creating the secret, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/create_database_secret.html">Create a database secret</a>.</p>',
    }),
    sql: t.String({
      minLength: 0,
      maxLength: 65536,
      description:
        "The SQL statement to run. Don't include a semicolon (;) at the end of the SQL statement.",
    }),
    database: t.Optional(
      t.String({ minLength: 0, maxLength: 64, description: 'The name of the database.' }),
    ),
    schema: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 64,
        description:
          "<p>The name of the database schema.</p> <note> <p>Currently, the <code>schema</code> parameter isn't supported.</p> </note>",
      }),
    ),
    parameterSets: t.Optional(
      t.Array(SqlParametersListSchema, {
        description:
          '<p>The parameter set for the batch operation.</p> <p>The SQL statement is executed as many times as the number of parameter sets provided. To execute a SQL statement with no parameters, use one of the following options:</p> <ul> <li> <p>Specify one or more empty parameter sets.</p> </li> <li> <p>Use the <code>ExecuteStatement</code> operation instead of the <code>BatchExecuteStatement</code> operation.</p> </li> </ul> <note> <p>Array parameters are not supported.</p> </note>',
      }),
    ),
    transactionId: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 192,
        description:
          "<p>The identifier of a transaction that was started by using the <code>BeginTransaction</code> operation. Specify the transaction ID of the transaction that you want to include the SQL statement in.</p> <p>If the SQL statement is not part of a transaction, don't set this parameter.</p>",
      }),
    ),
  }),
} as const

export type BatchexecuteModel = {
  [k in keyof typeof BatchexecuteModel]: UnwrapSchema<(typeof BatchexecuteModel)[k]>
}
