import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AccessDeniedExceptionSchema,
  BadRequestExceptionSchema,
  StatementTimeoutExceptionSchema,
  InternalServerErrorExceptionSchema,
  ForbiddenExceptionSchema,
  ServiceUnavailableErrorSchema,
  ExecuteStatementResponseSchema,
  SqlParameterSchema,
  DecimalReturnTypeSchema,
  LongReturnTypeSchema,
} from '../components'

export const executeHandler = new Hono().post(
  '/Execute',
  describeRoute({
    operationId: 'ExecuteStatement',
    description:
      "<p>Runs a SQL statement against a database.</p> <note> <p>If a call isn't part of a transaction because it doesn't include the <code>transactionID</code> parameter, changes that result from the call are committed automatically.</p> <p>If the binary response data from the database is more than 1 MB, the call is terminated.</p> </note>",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ExecuteStatementResponseSchema) } },
      },
      '480': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'BadRequestException',
        content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
      },
      '482': {
        description: 'StatementTimeoutException',
        content: { 'application/json': { schema: resolver(StatementTimeoutExceptionSchema) } },
      },
      '483': {
        description: 'InternalServerErrorException',
        content: { 'application/json': { schema: resolver(InternalServerErrorExceptionSchema) } },
      },
      '484': {
        description: 'ForbiddenException',
        content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
      },
      '485': {
        description: 'ServiceUnavailableError',
        content: { 'application/json': { schema: resolver(ServiceUnavailableErrorSchema) } },
      },
    },
  }),
  validator(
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
  validator(
    'json',
    v.object({
      resourceArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(11), v.maxCodePoints(100)),
        v.description('The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.'),
      ),
      secretArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(11), v.maxCodePoints(100)),
        v.description(
          '<p>The ARN of the secret that enables access to the DB cluster. Enter the database user name and password for the credentials in the secret.</p> <p>For information about creating the secret, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/create_database_secret.html">Create a database secret</a>.</p>',
        ),
      ),
      sql: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(65536)),
        v.description('The SQL statement to run.'),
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
          v.description(
            "<p>The name of the database schema.</p> <note> <p>Currently, the <code>schema</code> parameter isn't supported.</p> </note>",
          ),
        ),
      ),
      parameters: v.optional(
        v.pipe(
          v.array(SqlParameterSchema),
          v.description(
            '<p>The parameters for the SQL statement.</p> <note> <p>Array parameters are not supported.</p> </note>',
          ),
        ),
      ),
      transactionId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(192)),
          v.description(
            "<p>The identifier of a transaction that was started by using the <code>BeginTransaction</code> operation. Specify the transaction ID of the transaction that you want to include the SQL statement in.</p> <p>If the SQL statement is not part of a transaction, don't set this parameter.</p>",
          ),
        ),
      ),
      includeResultMetadata: v.optional(
        v.pipe(
          v.boolean(),
          v.description('A value that indicates whether to include metadata in the results.'),
        ),
      ),
      continueAfterTimeout: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '<p>A value that indicates whether to continue running the statement after the call times out. By default, the statement stops running when the call times out.</p> <note> <p>For DDL statements, we recommend continuing to run the statement after the call times out. When a DDL statement terminates before it is finished running, it can result in errors and possibly corrupted data structures.</p> </note>',
          ),
        ),
      ),
      resultSetOptions: v.optional(
        v.pipe(
          v.partial(
            v.object({
              decimalReturnType: v.intersect([
                DecimalReturnTypeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>A value that indicates how a field of <code>DECIMAL</code> type is represented in the response. The value of <code>STRING</code>, the default, specifies that it is converted to a String value. The value of <code>DOUBLE_OR_LONG</code> specifies that it is converted to a Long value if its scale is 0, or to a Double value otherwise.</p> <note> <p>Conversion to Double or Long can result in roundoff errors due to precision loss. We recommend converting to String, especially when working with currency values.</p> </note>',
                  ),
                ),
              ]),
              longReturnType: v.intersect([
                LongReturnTypeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A value that indicates how a field of <code>LONG</code> type is represented. Allowed values are <code>LONG</code> and <code>STRING</code>. The default is <code>LONG</code>. Specify <code>STRING</code> if the length or precision of numeric values might cause truncation or rounding errors. ',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Options that control how the result set is returned.'),
        ),
      ),
      formatRecordsAs: v.optional(
        v.pipe(
          v.picklist(['NONE', 'JSON']),
          v.description(
            '<p>A value that indicates whether to format the result set as a single JSON string. This parameter only applies to <code>SELECT</code> statements and is ignored for other types of statements. Allowed values are <code>NONE</code> and <code>JSON</code>. The default value is <code>NONE</code>. The result is returned in the <code>formattedRecords</code> field.</p> <p>For usage information about the JSON format for result sets, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/data-api.html">Using the Data API</a> in the <i>Amazon Aurora User Guide</i>.</p>',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
