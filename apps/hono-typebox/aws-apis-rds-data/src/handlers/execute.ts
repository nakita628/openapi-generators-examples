import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SqlParameterSchema, DecimalReturnTypeSchema, LongReturnTypeSchema } from '../components'

export const executeHandler = new Hono().post(
  '/Execute',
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
        description: 'The SQL statement to run.',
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
      parameters: Type.Optional(
        Type.Array(SqlParameterSchema, {
          description:
            '<p>The parameters for the SQL statement.</p> <note> <p>Array parameters are not supported.</p> </note>',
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
      includeResultMetadata: Type.Optional(
        Type.Boolean({
          description: 'A value that indicates whether to include metadata in the results.',
        }),
      ),
      continueAfterTimeout: Type.Optional(
        Type.Boolean({
          description:
            '<p>A value that indicates whether to continue running the statement after the call times out. By default, the statement stops running when the call times out.</p> <note> <p>For DDL statements, we recommend continuing to run the statement after the call times out. When a DDL statement terminates before it is finished running, it can result in errors and possibly corrupted data structures.</p> </note>',
        }),
      ),
      resultSetOptions: Type.Optional(
        Type.Object(
          {
            decimalReturnType: Type.Optional(
              Type.Intersect([
                DecimalReturnTypeSchema,
                Type.Any({
                  description:
                    '<p>A value that indicates how a field of <code>DECIMAL</code> type is represented in the response. The value of <code>STRING</code>, the default, specifies that it is converted to a String value. The value of <code>DOUBLE_OR_LONG</code> specifies that it is converted to a Long value if its scale is 0, or to a Double value otherwise.</p> <note> <p>Conversion to Double or Long can result in roundoff errors due to precision loss. We recommend converting to String, especially when working with currency values.</p> </note>',
                }),
              ]),
            ),
            longReturnType: Type.Optional(
              Type.Intersect([
                LongReturnTypeSchema,
                Type.Any({
                  description:
                    'A value that indicates how a field of <code>LONG</code> type is represented. Allowed values are <code>LONG</code> and <code>STRING</code>. The default is <code>LONG</code>. Specify <code>STRING</code> if the length or precision of numeric values might cause truncation or rounding errors. ',
                }),
              ]),
            ),
          },
          { description: 'Options that control how the result set is returned.' },
        ),
      ),
      formatRecordsAs: Type.Optional(
        Type.Union([Type.Literal('NONE'), Type.Literal('JSON')], {
          description:
            '<p>A value that indicates whether to format the result set as a single JSON string. This parameter only applies to <code>SELECT</code> statements and is ignored for other types of statements. Allowed values are <code>NONE</code> and <code>JSON</code>. The default value is <code>NONE</code>. The result is returned in the <code>formattedRecords</code> field.</p> <p>For usage information about the JSON format for result sets, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/data-api.html">Using the Data API</a> in the <i>Amazon Aurora User Guide</i>.</p>',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
