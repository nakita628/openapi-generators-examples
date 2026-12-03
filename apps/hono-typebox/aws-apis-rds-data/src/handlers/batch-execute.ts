import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SqlParametersListSchema } from '../components'

export const batchExecuteHandler = new Hono().post(
  '/BatchExecute',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      resourceArn: Type.String({
        minLength: 11,
        maxLength: 100,
        description: 'The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.',
      }),
      secretArn: Type.String({
        minLength: 11,
        maxLength: 100,
        description:
          '<p>The ARN of the secret that enables access to the DB cluster. Enter the database user name and password for the credentials in the secret.</p> <p>For information about creating the secret, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/create_database_secret.html">Create a database secret</a>.</p>',
      }),
      sql: Type.String({
        minLength: 0,
        maxLength: 65536,
        description:
          "The SQL statement to run. Don't include a semicolon (;) at the end of the SQL statement.",
      }),
      database: Type.Optional(
        Type.String({ minLength: 0, maxLength: 64, description: 'The name of the database.' }),
      ),
      schema: Type.Optional(
        Type.String({
          minLength: 0,
          maxLength: 64,
          description:
            "<p>The name of the database schema.</p> <note> <p>Currently, the <code>schema</code> parameter isn't supported.</p> </note>",
        }),
      ),
      parameterSets: Type.Optional(
        Type.Array(SqlParametersListSchema, {
          description:
            '<p>The parameter set for the batch operation.</p> <p>The SQL statement is executed as many times as the number of parameter sets provided. To execute a SQL statement with no parameters, use one of the following options:</p> <ul> <li> <p>Specify one or more empty parameter sets.</p> </li> <li> <p>Use the <code>ExecuteStatement</code> operation instead of the <code>BatchExecuteStatement</code> operation.</p> </li> </ul> <note> <p>Array parameters are not supported.</p> </note>',
        }),
      ),
      transactionId: Type.Optional(
        Type.String({
          minLength: 0,
          maxLength: 192,
          description:
            "<p>The identifier of a transaction that was started by using the <code>BeginTransaction</code> operation. Specify the transaction ID of the transaction that you want to include the SQL statement in.</p> <p>If the SQL statement is not part of a transaction, don't set this parameter.</p>",
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
