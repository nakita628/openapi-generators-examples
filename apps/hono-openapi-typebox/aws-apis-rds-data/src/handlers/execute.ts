import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const executeHandler = new Hono().post(
  '/Execute',
  describeRoute({
    operationId: 'ExecuteStatement',
    description:
      "<p>Runs a SQL statement against a database.</p> <note> <p>If a call isn't part of a transaction because it doesn't include the <code>transactionID</code> parameter, changes that result from the call are committed automatically.</p> <p>If the binary response data from the database is more than 1 MB, the call is terminated.</p> </note>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ExecuteStatementResponseSchema)),
          },
        },
      },
      '480': {
        description: 'AccessDeniedException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)) },
        },
      },
      '481': {
        description: 'BadRequestException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(BadRequestExceptionSchema)) },
        },
      },
      '482': {
        description: 'StatementTimeoutException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(StatementTimeoutExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InternalServerErrorException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'ForbiddenException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ForbiddenExceptionSchema)) },
        },
      },
      '485': {
        description: 'ServiceUnavailableError',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServiceUnavailableErrorSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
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
  ),
  validator(
    'json',
    toStandardSchemaV1(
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
  ),
  (c) => { throw new Error('Not implemented') },
)
