import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const executeSqlHandler = new Hono().post(
  '/ExecuteSql',
  sValidator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  sValidator(
    'json',
    v.object({
      dbClusterOrInstanceArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(11), v.maxCodePoints(100)),
        v.description('The ARN of the Aurora Serverless DB cluster.'),
      ),
      awsSecretStoreArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(11), v.maxCodePoints(100)),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the secret that enables access to the DB cluster. Enter the database user name and password for the credentials in the secret.</p> <p>For information about creating the secret, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/create_database_secret.html">Create a database secret</a>.</p>',
        ),
      ),
      sqlStatements: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(65536)),
        v.description(
          '<p>One or more SQL statements to run on the DB cluster.</p> <p>You can separate SQL statements from each other with a semicolon (;). Any valid SQL statement is permitted, including data definition, data manipulation, and commit statements. </p>',
        ),
      ),
      database: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
          v.description('The name of the database.'),
        ),
      ),
      schema: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
          v.description('The name of the database schema.'),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
