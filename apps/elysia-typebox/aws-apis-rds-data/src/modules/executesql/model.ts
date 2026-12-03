import { t, type UnwrapSchema } from 'elysia'

export const ExecutesqlModel = {
  ExecuteSqlHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ExecuteSqlBody: t.Object({
    dbClusterOrInstanceArn: t.String({
      minLength: 11,
      maxLength: 100,
      description: 'The ARN of the Aurora Serverless DB cluster.',
    }),
    awsSecretStoreArn: t.String({
      minLength: 11,
      maxLength: 100,
      description:
        '<p>The Amazon Resource Name (ARN) of the secret that enables access to the DB cluster. Enter the database user name and password for the credentials in the secret.</p> <p>For information about creating the secret, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/create_database_secret.html">Create a database secret</a>.</p>',
    }),
    sqlStatements: t.String({
      minLength: 0,
      maxLength: 65536,
      description:
        '<p>One or more SQL statements to run on the DB cluster.</p> <p>You can separate SQL statements from each other with a semicolon (;). Any valid SQL statement is permitted, including data definition, data manipulation, and commit statements. </p>',
    }),
    database: t.Optional(
      t.String({ minLength: 0, maxLength: 64, description: 'The name of the database.' }),
    ),
    schema: t.Optional(
      t.String({ minLength: 0, maxLength: 64, description: 'The name of the database schema.' }),
    ),
  }),
} as const

export type ExecutesqlModel = {
  [k in keyof typeof ExecutesqlModel]: UnwrapSchema<(typeof ExecutesqlModel)[k]>
}
