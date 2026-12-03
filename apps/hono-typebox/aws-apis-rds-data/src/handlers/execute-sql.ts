import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const executeSqlHandler = new Hono().post(
  '/ExecuteSql',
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
      dbClusterOrInstanceArn: Type.String({
        minLength: 11,
        maxLength: 100,
        description: 'The ARN of the Aurora Serverless DB cluster.',
      }),
      awsSecretStoreArn: Type.String({
        minLength: 11,
        maxLength: 100,
        description:
          '<p>The Amazon Resource Name (ARN) of the secret that enables access to the DB cluster. Enter the database user name and password for the credentials in the secret.</p> <p>For information about creating the secret, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/create_database_secret.html">Create a database secret</a>.</p>',
      }),
      sqlStatements: Type.String({
        minLength: 0,
        maxLength: 65536,
        description:
          '<p>One or more SQL statements to run on the DB cluster.</p> <p>You can separate SQL statements from each other with a semicolon (;). Any valid SQL statement is permitted, including data definition, data manipulation, and commit statements. </p>',
      }),
      database: Type.Optional(
        Type.String({ minLength: 0, maxLength: 64, description: 'The name of the database.' }),
      ),
      schema: Type.Optional(
        Type.String({
          minLength: 0,
          maxLength: 64,
          description: 'The name of the database schema.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
