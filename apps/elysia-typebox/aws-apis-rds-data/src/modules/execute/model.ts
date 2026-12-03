import { t, type UnwrapSchema } from 'elysia'
import {
  DecimalReturnTypeSchema,
  LongReturnTypeSchema,
  SqlParameterSchema,
} from '../../components/schemas'

export const ExecuteModel = {
  ExecuteStatementHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ExecuteStatementBody: t.Object({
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
    sql: t.String({ minLength: 0, maxLength: 65536, description: 'The SQL statement to run.' }),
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
    parameters: t.Optional(
      t.Array(SqlParameterSchema, {
        description:
          '<p>The parameters for the SQL statement.</p> <note> <p>Array parameters are not supported.</p> </note>',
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
    includeResultMetadata: t.Optional(
      t.Boolean({
        description: 'A value that indicates whether to include metadata in the results.',
      }),
    ),
    continueAfterTimeout: t.Optional(
      t.Boolean({
        description:
          '<p>A value that indicates whether to continue running the statement after the call times out. By default, the statement stops running when the call times out.</p> <note> <p>For DDL statements, we recommend continuing to run the statement after the call times out. When a DDL statement terminates before it is finished running, it can result in errors and possibly corrupted data structures.</p> </note>',
      }),
    ),
    resultSetOptions: t.Optional(
      t.Object(
        {
          decimalReturnType: t.Optional(t.Intersect([DecimalReturnTypeSchema, t.Unknown()])),
          longReturnType: t.Optional(t.Intersect([LongReturnTypeSchema, t.Unknown()])),
        },
        { description: 'Options that control how the result set is returned.' },
      ),
    ),
    formatRecordsAs: t.Optional(
      t.UnionEnum(['NONE', 'JSON'], {
        description:
          '<p>A value that indicates whether to format the result set as a single JSON string. This parameter only applies to <code>SELECT</code> statements and is ignored for other types of statements. Allowed values are <code>NONE</code> and <code>JSON</code>. The default value is <code>NONE</code>. The result is returned in the <code>formattedRecords</code> field.</p> <p>For usage information about the JSON format for result sets, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/data-api.html">Using the Data API</a> in the <i>Amazon Aurora User Guide</i>.</p>',
        default: undefined,
      }),
    ),
  }),
} as const

export type ExecuteModel = {
  [k in keyof typeof ExecuteModel]: UnwrapSchema<(typeof ExecuteModel)[k]>
}
