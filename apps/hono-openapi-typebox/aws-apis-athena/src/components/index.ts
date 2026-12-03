import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const NameStringSchema = Type.String({ ref: 'NameString', minLength: 1, maxLength: 128 })

export type NameString = Static<typeof NameStringSchema>

export const DescriptionStringSchema = Type.String({
  ref: 'DescriptionString',
  minLength: 1,
  maxLength: 1024,
})

export type DescriptionString = Static<typeof DescriptionStringSchema>

export const DatabaseStringSchema = Type.String({
  ref: 'DatabaseString',
  minLength: 1,
  maxLength: 255,
})

export type DatabaseString = Static<typeof DatabaseStringSchema>

export const QueryStringSchema = Type.String({
  ref: 'QueryString',
  minLength: 1,
  maxLength: 262144,
})

export type QueryString = Static<typeof QueryStringSchema>

export const NamedQueryIdSchema = Type.String({
  ref: 'NamedQueryId',
  pattern: '\\S+',
  minLength: 1,
  maxLength: 128,
})

export type NamedQueryId = Static<typeof NamedQueryIdSchema>

export const WorkGroupNameSchema = Type.String({
  ref: 'WorkGroupName',
  pattern: '[a-zA-Z0-9._-]{1,128}',
})

export type WorkGroupName = Static<typeof WorkGroupNameSchema>

export const NamedQuerySchema = Type.Object(
  {
    Name: Type.Intersect([NameStringSchema, Type.Any({ description: 'The query name.' })]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'The query description.' }),
      ]),
    ),
    Database: Type.Intersect([
      DatabaseStringSchema,
      Type.Any({ description: 'The database to which the query belongs.' }),
    ]),
    QueryString: Type.Intersect([
      QueryStringSchema,
      Type.Any({ description: 'The SQL statements that make up the query.' }),
    ]),
    NamedQueryId: Type.Optional(
      Type.Intersect([
        NamedQueryIdSchema,
        Type.Any({ description: 'The unique identifier of the query.' }),
      ]),
    ),
    WorkGroup: Type.Optional(
      Type.Intersect([
        WorkGroupNameSchema,
        Type.Any({ description: 'The name of the workgroup that contains the named query.' }),
      ]),
    ),
  },
  {
    ref: 'NamedQuery',
    description:
      'A query, where <code>QueryString</code> contains the SQL statements that make up the query.',
  },
)

export type NamedQuery = Static<typeof NamedQuerySchema>

export const NamedQueryListSchema = Type.Array(NamedQuerySchema, { ref: 'NamedQueryList' })

export type NamedQueryList = Static<typeof NamedQueryListSchema>

export const ErrorCodeSchema = Type.String({
  ref: 'ErrorCode',
  minLength: 1,
  maxLength: 256,
  description:
    'The error code returned when the query execution failed to process, or when the processing request for the named query failed.',
})

export type ErrorCode = Static<typeof ErrorCodeSchema>

export const ErrorMessageSchema = Type.String({ ref: 'ErrorMessage' })

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const UnprocessedNamedQueryIdSchema = Type.Object(
  {
    NamedQueryId: Type.Optional(
      Type.Intersect([
        NamedQueryIdSchema,
        Type.Any({ description: 'The unique identifier of the named query.' }),
      ]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([
        ErrorCodeSchema,
        Type.Any({
          description:
            'The error code returned when the processing request for the named query failed, if applicable.',
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description:
            'The error message returned when the processing request for the named query failed, if applicable.',
        }),
      ]),
    ),
  },
  {
    ref: 'UnprocessedNamedQueryId',
    description: 'Information about a named query ID that could not be processed.',
  },
)

export type UnprocessedNamedQueryId = Static<typeof UnprocessedNamedQueryIdSchema>

export const UnprocessedNamedQueryIdListSchema = Type.Array(UnprocessedNamedQueryIdSchema, {
  ref: 'UnprocessedNamedQueryIdList',
})

export type UnprocessedNamedQueryIdList = Static<typeof UnprocessedNamedQueryIdListSchema>

export const BatchGetNamedQueryOutputSchema = Type.Object(
  {
    NamedQueries: Type.Optional(
      Type.Intersect([
        NamedQueryListSchema,
        Type.Any({ description: 'Information about the named query IDs submitted.' }),
      ]),
    ),
    UnprocessedNamedQueryIds: Type.Optional(
      Type.Intersect([
        UnprocessedNamedQueryIdListSchema,
        Type.Any({ description: 'Information about provided query IDs.' }),
      ]),
    ),
  },
  { ref: 'BatchGetNamedQueryOutput' },
)

export type BatchGetNamedQueryOutput = Static<typeof BatchGetNamedQueryOutputSchema>

export const NamedQueryIdListSchema = Type.Array(NamedQueryIdSchema, {
  ref: 'NamedQueryIdList',
  minItems: 1,
  maxItems: 50,
})

export type NamedQueryIdList = Static<typeof NamedQueryIdListSchema>

export const BatchGetNamedQueryInputSchema = Type.Object(
  {
    NamedQueryIds: Type.Intersect([
      NamedQueryIdListSchema,
      Type.Any({ description: 'An array of query IDs.' }),
    ]),
  },
  { ref: 'BatchGetNamedQueryInput', description: 'Contains an array of named query IDs.' },
)

export type BatchGetNamedQueryInput = Static<typeof BatchGetNamedQueryInputSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const InvalidRequestExceptionSchema = Type.Any({ ref: 'InvalidRequestException' })

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const StatementNameSchema = Type.String({
  ref: 'StatementName',
  pattern: '[a-zA-Z_][a-zA-Z0-9_@:]{1,256}',
  minLength: 1,
  maxLength: 256,
})

export type StatementName = Static<typeof StatementNameSchema>

export const DateSchema = Type.String({ ref: 'Date', format: 'date-time' })

export type Date = Static<typeof DateSchema>

export const PreparedStatementSchema = Type.Object(
  {
    StatementName: Type.Optional(
      Type.Intersect([
        StatementNameSchema,
        Type.Any({ description: 'The name of the prepared statement.' }),
      ]),
    ),
    QueryStatement: Type.Optional(
      Type.Intersect([
        QueryStringSchema,
        Type.Any({ description: 'The query string for the prepared statement.' }),
      ]),
    ),
    WorkGroupName: Type.Optional(
      Type.Intersect([
        WorkGroupNameSchema,
        Type.Any({
          description: 'The name of the workgroup to which the prepared statement belongs.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'The description of the prepared statement.' }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The last modified time of the prepared statement.' }),
      ]),
    ),
  },
  { ref: 'PreparedStatement', description: 'A prepared SQL statement for use with Athena.' },
)

export type PreparedStatement = Static<typeof PreparedStatementSchema>

export const PreparedStatementDetailsListSchema = Type.Array(PreparedStatementSchema, {
  ref: 'PreparedStatementDetailsList',
})

export type PreparedStatementDetailsList = Static<typeof PreparedStatementDetailsListSchema>

export const UnprocessedPreparedStatementNameSchema = Type.Object(
  {
    StatementName: Type.Optional(
      Type.Intersect([
        StatementNameSchema,
        Type.Any({
          description:
            'The name of a prepared statement that could not be returned due to an error.',
        }),
      ]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([
        ErrorCodeSchema,
        Type.Any({
          description:
            'The error code returned when the request for the prepared statement failed.',
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description:
            '<p>The error message containing the reason why the prepared statement could not be returned. The following error messages are possible:</p> <ul> <li> <p> <code>INVALID_INPUT</code> - The name of the prepared statement that was provided is not valid (for example, the name is too long).</p> </li> <li> <p> <code>STATEMENT_NOT_FOUND</code> - A prepared statement with the name provided could not be found.</p> </li> <li> <p> <code>UNAUTHORIZED</code> - The requester does not have permission to access the workgroup that contains the prepared statement.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'UnprocessedPreparedStatementName',
    description: 'The name of a prepared statement that could not be returned.',
  },
)

export type UnprocessedPreparedStatementName = Static<typeof UnprocessedPreparedStatementNameSchema>

export const UnprocessedPreparedStatementNameListSchema = Type.Array(
  UnprocessedPreparedStatementNameSchema,
  { ref: 'UnprocessedPreparedStatementNameList' },
)

export type UnprocessedPreparedStatementNameList = Static<
  typeof UnprocessedPreparedStatementNameListSchema
>

export const BatchGetPreparedStatementOutputSchema = Type.Object(
  {
    PreparedStatements: Type.Optional(
      Type.Intersect([
        PreparedStatementDetailsListSchema,
        Type.Any({ description: 'The list of prepared statements returned.' }),
      ]),
    ),
    UnprocessedPreparedStatementNames: Type.Optional(
      Type.Intersect([
        UnprocessedPreparedStatementNameListSchema,
        Type.Any({
          description:
            'A list of one or more prepared statements that were requested but could not be returned.',
        }),
      ]),
    ),
  },
  { ref: 'BatchGetPreparedStatementOutput' },
)

export type BatchGetPreparedStatementOutput = Static<typeof BatchGetPreparedStatementOutputSchema>

export const PreparedStatementNameListSchema = Type.Array(StatementNameSchema, {
  ref: 'PreparedStatementNameList',
})

export type PreparedStatementNameList = Static<typeof PreparedStatementNameListSchema>

export const BatchGetPreparedStatementInputSchema = Type.Object(
  {
    PreparedStatementNames: Type.Intersect([
      PreparedStatementNameListSchema,
      Type.Any({ description: 'A list of prepared statement names to return.' }),
    ]),
    WorkGroup: Type.Intersect([
      WorkGroupNameSchema,
      Type.Any({
        description: 'The name of the workgroup to which the prepared statements belong.',
      }),
    ]),
  },
  { ref: 'BatchGetPreparedStatementInput' },
)

export type BatchGetPreparedStatementInput = Static<typeof BatchGetPreparedStatementInputSchema>

export const QueryExecutionIdSchema = Type.String({
  ref: 'QueryExecutionId',
  pattern: '\\S+',
  minLength: 1,
  maxLength: 128,
})

export type QueryExecutionId = Static<typeof QueryExecutionIdSchema>

export const StatementTypeSchema = Type.Union(
  [Type.Literal('DDL'), Type.Literal('DML'), Type.Literal('UTILITY')],
  { ref: 'StatementType' },
)

export type StatementType = Static<typeof StatementTypeSchema>

export const ResultOutputLocationSchema = Type.String({ ref: 'ResultOutputLocation' })

export type ResultOutputLocation = Static<typeof ResultOutputLocationSchema>

export const EncryptionOptionSchema = Type.Union(
  [Type.Literal('SSE_S3'), Type.Literal('SSE_KMS'), Type.Literal('CSE_KMS')],
  { ref: 'EncryptionOption' },
)

export type EncryptionOption = Static<typeof EncryptionOptionSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const EncryptionConfigurationSchema = Type.Object(
  {
    EncryptionOption: Type.Intersect([
      EncryptionOptionSchema,
      Type.Any({
        description:
          "<p>Indicates whether Amazon S3 server-side encryption with Amazon S3-managed keys (<code>SSE_S3</code>), server-side encryption with KMS-managed keys (<code>SSE_KMS</code>), or client-side encryption with KMS-managed keys (<code>CSE_KMS</code>) is used.</p> <p>If a query runs in a workgroup and the workgroup overrides client-side settings, then the workgroup's setting for encryption is used. It specifies whether query results must be encrypted, for all queries that run in this workgroup. </p>",
      }),
    ]),
    KmsKey: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'For <code>SSE_KMS</code> and <code>CSE_KMS</code>, this is the KMS key ARN or ID.',
        }),
      ]),
    ),
  },
  {
    ref: 'EncryptionConfiguration',
    description:
      'If query and calculation results are encrypted in Amazon S3, indicates the encryption option used (for example, <code>SSE_KMS</code> or <code>CSE_KMS</code>) and key information.',
  },
)

export type EncryptionConfiguration = Static<typeof EncryptionConfigurationSchema>

export const AwsAccountIdSchema = Type.String({
  ref: 'AwsAccountId',
  pattern: '^[0-9]+$',
  minLength: 12,
  maxLength: 12,
})

export type AwsAccountId = Static<typeof AwsAccountIdSchema>

export const S3AclOptionSchema = Type.Literal('BUCKET_OWNER_FULL_CONTROL', { ref: 'S3AclOption' })

export type S3AclOption = Static<typeof S3AclOptionSchema>

export const AclConfigurationSchema = Type.Object(
  {
    S3AclOption: Type.Intersect([
      S3AclOptionSchema,
      Type.Any({
        description:
          'The Amazon S3 canned ACL that Athena should specify when storing query results. Currently the only supported canned ACL is <code>BUCKET_OWNER_FULL_CONTROL</code>. If a query runs in a workgroup and the workgroup overrides client-side settings, then the Amazon S3 canned ACL specified in the workgroup\'s settings is used for all queries that run in the workgroup. For more information about Amazon S3 canned ACLs, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/acl-overview.html#canned-acl">Canned ACL</a> in the <i>Amazon S3 User Guide</i>.',
      }),
    ]),
  },
  {
    ref: 'AclConfiguration',
    description:
      'Indicates that an Amazon S3 canned ACL should be set to control ownership of stored query results. When Athena stores query results in Amazon S3, the canned ACL is set with the <code>x-amz-acl</code> request header. For more information about S3 Object Ownership, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/about-object-ownership.html#object-ownership-overview">Object Ownership settings</a> in the <i>Amazon S3 User Guide</i>.',
  },
)

export type AclConfiguration = Static<typeof AclConfigurationSchema>

export const ResultConfigurationSchema = Type.Object(
  {
    OutputLocation: Type.Optional(
      Type.Intersect([
        ResultOutputLocationSchema,
        Type.Any({
          description:
            'The location in Amazon S3 where your query and calculation results are stored, such as <code>s3://path/to/query/bucket/</code>. To run the query, you must specify the query results location using one of the ways: either for individual queries using either this setting (client-side), or in the workgroup, using <a>WorkGroupConfiguration</a>. If none of them is set, Athena issues an error that no output location is provided. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/querying.html">Working with query results, recent queries, and output files</a>. If workgroup settings override client-side settings, then the query uses the settings specified for the workgroup. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a>.',
        }),
      ]),
    ),
    EncryptionConfiguration: Type.Optional(
      Type.Intersect([
        EncryptionConfigurationSchema,
        Type.Any({
          description:
            'If query and calculation results are encrypted in Amazon S3, indicates the encryption option used (for example, <code>SSE_KMS</code> or <code>CSE_KMS</code>) and key information. This is a client-side setting. If workgroup settings override client-side settings, then the query uses the encryption configuration that is specified for the workgroup, and also uses the location for storing query results specified in the workgroup. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a> and <a href="https://docs.aws.amazon.com/athena/latest/ug/workgroups-settings-override.html">Workgroup Settings Override Client-Side Settings</a>.',
        }),
      ]),
    ),
    ExpectedBucketOwner: Type.Optional(
      Type.Intersect([
        AwsAccountIdSchema,
        Type.Any({
          description:
            '<p>The Amazon Web Services account ID that you expect to be the owner of the Amazon S3 bucket specified by <a>ResultConfiguration$OutputLocation</a>. If set, Athena uses the value for <code>ExpectedBucketOwner</code> when it makes Amazon S3 calls to your specified output location. If the <code>ExpectedBucketOwner</code> Amazon Web Services account ID does not match the actual owner of the Amazon S3 bucket, the call fails with a permissions error.</p> <p>This is a client-side setting. If workgroup settings override client-side settings, then the query uses the <code>ExpectedBucketOwner</code> setting that is specified for the workgroup, and also uses the location for storing query results specified in the workgroup. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a> and <a href="https://docs.aws.amazon.com/athena/latest/ug/workgroups-settings-override.html">Workgroup Settings Override Client-Side Settings</a>.</p>',
        }),
      ]),
    ),
    AclConfiguration: Type.Optional(
      Type.Intersect([
        AclConfigurationSchema,
        Type.Any({
          description:
            'Indicates that an Amazon S3 canned ACL should be set to control ownership of stored query results. Currently the only supported canned ACL is <code>BUCKET_OWNER_FULL_CONTROL</code>. This is a client-side setting. If workgroup settings override client-side settings, then the query uses the ACL configuration that is specified for the workgroup, and also uses the location for storing query results specified in the workgroup. For more information, see <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a> and <a href="https://docs.aws.amazon.com/athena/latest/ug/workgroups-settings-override.html">Workgroup Settings Override Client-Side Settings</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResultConfiguration',
    description:
      'The location in Amazon S3 where query and calculation results are stored and the encryption option, if any, used for query and calculation results. These are known as "client-side settings". If workgroup settings override client-side settings, then the query uses the workgroup settings.',
  },
)

export type ResultConfiguration = Static<typeof ResultConfigurationSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const AgeSchema = Type.Integer({ ref: 'Age', minimum: 0, maximum: 10080 })

export type Age = Static<typeof AgeSchema>

export const ResultReuseByAgeConfigurationSchema = Type.Object(
  {
    Enabled: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'True if previous query results can be reused when the query is run; otherwise, false. The default is false.',
      }),
    ]),
    MaxAgeInMinutes: Type.Optional(
      Type.Intersect([
        AgeSchema,
        Type.Any({
          description:
            'Specifies, in minutes, the maximum age of a previous query result that Athena should consider for reuse. The default is 60.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResultReuseByAgeConfiguration',
    description:
      'Specifies whether previous query results are reused, and if so, their maximum age.',
  },
)

export type ResultReuseByAgeConfiguration = Static<typeof ResultReuseByAgeConfigurationSchema>

export const ResultReuseConfigurationSchema = Type.Object(
  {
    ResultReuseByAgeConfiguration: Type.Optional(
      Type.Intersect([
        ResultReuseByAgeConfigurationSchema,
        Type.Any({
          description:
            'Specifies whether previous query results are reused, and if so, their maximum age.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResultReuseConfiguration',
    description: 'Specifies the query result reuse behavior for the query.',
  },
)

export type ResultReuseConfiguration = Static<typeof ResultReuseConfigurationSchema>

export const CatalogNameStringSchema = Type.String({
  ref: 'CatalogNameString',
  minLength: 1,
  maxLength: 256,
})

export type CatalogNameString = Static<typeof CatalogNameStringSchema>

export const QueryExecutionContextSchema = Type.Object(
  {
    Database: Type.Optional(
      Type.Intersect([
        DatabaseStringSchema,
        Type.Any({
          description:
            'The name of the database used in the query execution. The database must exist in the catalog.',
        }),
      ]),
    ),
    Catalog: Type.Optional(
      Type.Intersect([
        CatalogNameStringSchema,
        Type.Any({ description: 'The name of the data catalog used in the query execution.' }),
      ]),
    ),
  },
  {
    ref: 'QueryExecutionContext',
    description: 'The database and data catalog context in which the query execution occurs.',
  },
)

export type QueryExecutionContext = Static<typeof QueryExecutionContextSchema>

export const QueryExecutionStateSchema = Type.Union(
  [
    Type.Literal('QUEUED'),
    Type.Literal('RUNNING'),
    Type.Literal('SUCCEEDED'),
    Type.Literal('FAILED'),
    Type.Literal('CANCELLED'),
  ],
  { ref: 'QueryExecutionState' },
)

export type QueryExecutionState = Static<typeof QueryExecutionStateSchema>

export const ErrorCategorySchema = Type.Integer({ ref: 'ErrorCategory', minimum: 1, maximum: 3 })

export type ErrorCategory = Static<typeof ErrorCategorySchema>

export const ErrorTypeSchema = Type.Integer({ ref: 'ErrorType', minimum: 0, maximum: 9999 })

export type ErrorType = Static<typeof ErrorTypeSchema>

export const AthenaErrorSchema = Type.Object(
  {
    ErrorCategory: Type.Optional(
      Type.Intersect([
        ErrorCategorySchema,
        Type.Any({
          description:
            '<p>An integer value that specifies the category of a query failure error. The following list shows the category for each integer value.</p> <p> <b>1</b> - System</p> <p> <b>2</b> - User</p> <p> <b>3</b> - Other</p>',
        }),
      ]),
    ),
    ErrorType: Type.Optional(
      Type.Intersect([
        ErrorTypeSchema,
        Type.Any({
          description:
            'An integer value that provides specific information about an Athena query error. For the meaning of specific values, see the <a href="https://docs.aws.amazon.com/athena/latest/ug/error-reference.html#error-reference-error-type-reference">Error Type Reference</a> in the <i>Amazon Athena User Guide</i>.',
        }),
      ]),
    ),
    Retryable: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'True if the query might succeed if resubmitted.' }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Contains a short description of the error that occurred.' }),
      ]),
    ),
  },
  {
    ref: 'AthenaError',
    description:
      'Provides information about an Athena query error. The <code>AthenaError</code> feature provides standardized error information to help you understand failed queries and take steps after a query failure occurs. <code>AthenaError</code> includes an <code>ErrorCategory</code> field that specifies whether the cause of the failed query is due to system error, user error, or other error.',
  },
)

export type AthenaError = Static<typeof AthenaErrorSchema>

export const QueryExecutionStatusSchema = Type.Object(
  {
    State: Type.Optional(
      Type.Intersect([
        QueryExecutionStateSchema,
        Type.Any({
          description:
            '<p>The state of query execution. <code>QUEUED</code> indicates that the query has been submitted to the service, and Athena will execute the query as soon as resources are available. <code>RUNNING</code> indicates that the query is in execution phase. <code>SUCCEEDED</code> indicates that the query completed without errors. <code>FAILED</code> indicates that the query experienced an error and did not complete processing. <code>CANCELLED</code> indicates that a user input interrupted query execution.</p> <note> <p>Athena automatically retries your queries in cases of certain transient errors. As a result, you may see the query state transition from <code>RUNNING</code> or <code>FAILED</code> to <code>QUEUED</code>. </p> </note>',
        }),
      ]),
    ),
    StateChangeReason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Further detail about the status of the query.' }),
      ]),
    ),
    SubmissionDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time that the query was submitted.' }),
      ]),
    ),
    CompletionDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time that the query completed.' }),
      ]),
    ),
    AthenaError: Type.Optional(
      Type.Intersect([
        AthenaErrorSchema,
        Type.Any({ description: 'Provides information about an Athena query error.' }),
      ]),
    ),
  },
  {
    ref: 'QueryExecutionStatus',
    description:
      'The completion date, current state, submission time, and state change reason (if applicable) for the query execution.',
  },
)

export type QueryExecutionStatus = Static<typeof QueryExecutionStatusSchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const ResultReuseInformationSchema = Type.Object(
  {
    ReusedPreviousResult: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'True if a previous query result was reused; false if the result was generated from a new run of the query.',
      }),
    ]),
  },
  {
    ref: 'ResultReuseInformation',
    description: 'Contains information about whether the result of a previous query was reused.',
  },
)

export type ResultReuseInformation = Static<typeof ResultReuseInformationSchema>

export const QueryExecutionStatisticsSchema = Type.Object(
  {
    EngineExecutionTimeInMillis: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The number of milliseconds that the query took to execute.' }),
      ]),
    ),
    DataScannedInBytes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The number of bytes in the data that was queried.' }),
      ]),
    ),
    DataManifestLocation: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The location and file name of a data manifest file. The manifest file is saved to the Athena query results location in Amazon S3. The manifest file tracks files that the query wrote to Amazon S3. If the query fails, the manifest file also tracks files that the query intended to write. The manifest is useful for identifying orphaned files resulting from a failed query. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/querying.html">Working with Query Results, Output Files, and Query History</a> in the <i>Amazon Athena User Guide</i>.',
        }),
      ]),
    ),
    TotalExecutionTimeInMillis: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The number of milliseconds that Athena took to run the query.' }),
      ]),
    ),
    QueryQueueTimeInMillis: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The number of milliseconds that the query was in your query queue waiting for resources. Note that if transient errors occur, Athena might automatically add the query back to the queue.',
        }),
      ]),
    ),
    QueryPlanningTimeInMillis: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The number of milliseconds that Athena took to plan the query processing flow. This includes the time spent retrieving table partitions from the data source. Note that because the query engine performs the query planning, query planning time is a subset of engine processing time.',
        }),
      ]),
    ),
    ServiceProcessingTimeInMillis: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The number of milliseconds that Athena took to finalize and publish the query results after the query engine finished running the query.',
        }),
      ]),
    ),
    ResultReuseInformation: Type.Optional(
      Type.Intersect([
        ResultReuseInformationSchema,
        Type.Any({
          description:
            'Contains information about whether previous query results were reused for the query.',
        }),
      ]),
    ),
  },
  {
    ref: 'QueryExecutionStatistics',
    description:
      'The amount of data scanned during the query execution and the amount of time that it took to execute, and the type of statement that was run.',
  },
)

export type QueryExecutionStatistics = Static<typeof QueryExecutionStatisticsSchema>

export const EngineVersionSchema = Type.Object(
  {
    SelectedEngineVersion: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description:
            'The engine version requested by the user. Possible values are determined by the output of <code>ListEngineVersions</code>, including AUTO. The default is AUTO.',
        }),
      ]),
    ),
    EffectiveEngineVersion: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description:
            'Read only. The engine version on which the query runs. If the user requests a valid engine version other than Auto, the effective engine version is the same as the engine version that the user requested. If the user requests Auto, the effective engine version is chosen by Athena. When a request to update the engine version is made by a <code>CreateWorkGroup</code> or <code>UpdateWorkGroup</code> operation, the <code>EffectiveEngineVersion</code> field is ignored.',
        }),
      ]),
    ),
  },
  {
    ref: 'EngineVersion',
    description:
      'The Athena engine version for running queries, or the PySpark engine version for running sessions.',
  },
)

export type EngineVersion = Static<typeof EngineVersionSchema>

export const ExecutionParameterSchema = Type.String({
  ref: 'ExecutionParameter',
  minLength: 1,
  maxLength: 1024,
})

export type ExecutionParameter = Static<typeof ExecutionParameterSchema>

export const ExecutionParametersSchema = Type.Array(ExecutionParameterSchema, {
  ref: 'ExecutionParameters',
  minItems: 1,
})

export type ExecutionParameters = Static<typeof ExecutionParametersSchema>

export const QueryExecutionSchema = Type.Object(
  {
    QueryExecutionId: Type.Optional(
      Type.Intersect([
        QueryExecutionIdSchema,
        Type.Any({ description: 'The unique identifier for each query execution.' }),
      ]),
    ),
    Query: Type.Optional(
      Type.Intersect([
        QueryStringSchema,
        Type.Any({ description: 'The SQL query statements which the query execution ran.' }),
      ]),
    ),
    StatementType: Type.Optional(
      Type.Intersect([
        StatementTypeSchema,
        Type.Any({
          description:
            'The type of query statement that was run. <code>DDL</code> indicates DDL query statements. <code>DML</code> indicates DML (Data Manipulation Language) query statements, such as <code>CREATE TABLE AS SELECT</code>. <code>UTILITY</code> indicates query statements other than DDL and DML, such as <code>SHOW CREATE TABLE</code>, or <code>DESCRIBE TABLE</code>.',
        }),
      ]),
    ),
    ResultConfiguration: Type.Optional(
      Type.Intersect([
        ResultConfigurationSchema,
        Type.Any({
          description:
            'The location in Amazon S3 where query and calculation results are stored and the encryption option, if any, used for query results. These are known as "client-side settings". If workgroup settings override client-side settings, then the query uses the location for the query results and the encryption configuration that are specified for the workgroup.',
        }),
      ]),
    ),
    ResultReuseConfiguration: Type.Optional(
      Type.Intersect([
        ResultReuseConfigurationSchema,
        Type.Any({
          description: 'Specifies the query result reuse behavior that was used for the query.',
        }),
      ]),
    ),
    QueryExecutionContext: Type.Optional(
      Type.Intersect([
        QueryExecutionContextSchema,
        Type.Any({ description: 'The database in which the query execution occurred.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        QueryExecutionStatusSchema,
        Type.Any({
          description:
            'The completion date, current state, submission time, and state change reason (if applicable) for the query execution.',
        }),
      ]),
    ),
    Statistics: Type.Optional(
      Type.Intersect([
        QueryExecutionStatisticsSchema,
        Type.Any({
          description:
            'Query execution statistics, such as the amount of data scanned, the amount of time that the query took to process, and the type of statement that was run.',
        }),
      ]),
    ),
    WorkGroup: Type.Optional(
      Type.Intersect([
        WorkGroupNameSchema,
        Type.Any({ description: 'The name of the workgroup in which the query ran.' }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        EngineVersionSchema,
        Type.Any({ description: 'The engine version that executed the query.' }),
      ]),
    ),
    ExecutionParameters: Type.Optional(
      Type.Intersect([
        ExecutionParametersSchema,
        Type.Any({
          description:
            'A list of values for the parameters in a query. The values are applied sequentially to the parameters in the query in the order in which the parameters occur. The list of parameters is not returned in the response.',
        }),
      ]),
    ),
    SubstatementType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The kind of query statement that was run.' }),
      ]),
    ),
  },
  {
    ref: 'QueryExecution',
    description: 'Information about a single instance of a query execution.',
  },
)

export type QueryExecution = Static<typeof QueryExecutionSchema>

export const QueryExecutionListSchema = Type.Array(QueryExecutionSchema, {
  ref: 'QueryExecutionList',
})

export type QueryExecutionList = Static<typeof QueryExecutionListSchema>

export const UnprocessedQueryExecutionIdSchema = Type.Object(
  {
    QueryExecutionId: Type.Optional(
      Type.Intersect([
        QueryExecutionIdSchema,
        Type.Any({ description: 'The unique identifier of the query execution.' }),
      ]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([
        ErrorCodeSchema,
        Type.Any({
          description:
            'The error code returned when the query execution failed to process, if applicable.',
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description:
            'The error message returned when the query execution failed to process, if applicable.',
        }),
      ]),
    ),
  },
  {
    ref: 'UnprocessedQueryExecutionId',
    description: 'Describes a query execution that failed to process.',
  },
)

export type UnprocessedQueryExecutionId = Static<typeof UnprocessedQueryExecutionIdSchema>

export const UnprocessedQueryExecutionIdListSchema = Type.Array(UnprocessedQueryExecutionIdSchema, {
  ref: 'UnprocessedQueryExecutionIdList',
})

export type UnprocessedQueryExecutionIdList = Static<typeof UnprocessedQueryExecutionIdListSchema>

export const BatchGetQueryExecutionOutputSchema = Type.Object(
  {
    QueryExecutions: Type.Optional(
      Type.Intersect([
        QueryExecutionListSchema,
        Type.Any({ description: 'Information about a query execution.' }),
      ]),
    ),
    UnprocessedQueryExecutionIds: Type.Optional(
      Type.Intersect([
        UnprocessedQueryExecutionIdListSchema,
        Type.Any({ description: 'Information about the query executions that failed to run.' }),
      ]),
    ),
  },
  { ref: 'BatchGetQueryExecutionOutput' },
)

export type BatchGetQueryExecutionOutput = Static<typeof BatchGetQueryExecutionOutputSchema>

export const QueryExecutionIdListSchema = Type.Array(QueryExecutionIdSchema, {
  ref: 'QueryExecutionIdList',
  minItems: 1,
  maxItems: 50,
})

export type QueryExecutionIdList = Static<typeof QueryExecutionIdListSchema>

export const BatchGetQueryExecutionInputSchema = Type.Object(
  {
    QueryExecutionIds: Type.Intersect([
      QueryExecutionIdListSchema,
      Type.Any({ description: 'An array of query execution IDs.' }),
    ]),
  },
  { ref: 'BatchGetQueryExecutionInput', description: 'Contains an array of query execution IDs.' },
)

export type BatchGetQueryExecutionInput = Static<typeof BatchGetQueryExecutionInputSchema>

export const CancelCapacityReservationOutputSchema = Type.Object(
  {},
  { ref: 'CancelCapacityReservationOutput' },
)

export type CancelCapacityReservationOutput = Static<typeof CancelCapacityReservationOutputSchema>

export const CapacityReservationNameSchema = Type.String({
  ref: 'CapacityReservationName',
  pattern: '[a-zA-Z0-9._-]+',
  minLength: 1,
  maxLength: 128,
})

export type CapacityReservationName = Static<typeof CapacityReservationNameSchema>

export const CancelCapacityReservationInputSchema = Type.Object(
  {
    Name: Type.Intersect([
      CapacityReservationNameSchema,
      Type.Any({ description: 'The name of the capacity reservation to cancel.' }),
    ]),
  },
  { ref: 'CancelCapacityReservationInput' },
)

export type CancelCapacityReservationInput = Static<typeof CancelCapacityReservationInputSchema>

export const CreateCapacityReservationOutputSchema = Type.Object(
  {},
  { ref: 'CreateCapacityReservationOutput' },
)

export type CreateCapacityReservationOutput = Static<typeof CreateCapacityReservationOutputSchema>

export const TargetDpusIntegerSchema = Type.Integer({ ref: 'TargetDpusInteger', minimum: 24 })

export type TargetDpusInteger = Static<typeof TargetDpusIntegerSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        TagKeySchema,
        Type.Any({
          description:
            'A tag key. The tag key length is from 1 to 128 Unicode characters in UTF-8. You can use letters and numbers representable in UTF-8, and the following characters: + - = . _ : / @. Tag keys are case-sensitive and must be unique per resource. ',
        }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        TagValueSchema,
        Type.Any({
          description:
            'A tag value. The tag value length is from 0 to 256 Unicode characters in UTF-8. You can use letters and numbers representable in UTF-8, and the following characters: + - = . _ : / @. Tag values are case-sensitive. ',
        }),
      ]),
    ),
  },
  {
    ref: 'Tag',
    description:
      'A label that you assign to a resource. Athena resources include workgroups, data catalogs, and capacity reservations. Each tag consists of a key and an optional value, both of which you define. For example, you can use tags to categorize Athena resources by purpose, owner, or environment. Use a consistent set of tag keys to make it easier to search and filter the resources in your account. For best practices, see <a href="https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html">Tagging Best Practices</a>. Tag keys can be from 1 to 128 UTF-8 Unicode characters, and tag values can be from 0 to 256 UTF-8 Unicode characters. Tags can use letters and numbers representable in UTF-8, and the following characters: + - = . _ : / @. Tag keys and values are case-sensitive. Tag keys must be unique per resource. If you specify more than one tag, separate them by commas. ',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList' })

export type TagList = Static<typeof TagListSchema>

export const CreateCapacityReservationInputSchema = Type.Object(
  {
    TargetDpus: Type.Intersect([
      TargetDpusIntegerSchema,
      Type.Any({ description: 'The number of requested data processing units.' }),
    ]),
    Name: Type.Intersect([
      CapacityReservationNameSchema,
      Type.Any({ description: 'The name of the capacity reservation to create.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags for the capacity reservation.' }),
      ]),
    ),
  },
  { ref: 'CreateCapacityReservationInput' },
)

export type CreateCapacityReservationInput = Static<typeof CreateCapacityReservationInputSchema>

export const CreateDataCatalogOutputSchema = Type.Object({}, { ref: 'CreateDataCatalogOutput' })

export type CreateDataCatalogOutput = Static<typeof CreateDataCatalogOutputSchema>

export const DataCatalogTypeSchema = Type.Union(
  [Type.Literal('LAMBDA'), Type.Literal('GLUE'), Type.Literal('HIVE')],
  { ref: 'DataCatalogType' },
)

export type DataCatalogType = Static<typeof DataCatalogTypeSchema>

export const ParametersMapValueSchema = Type.String({ ref: 'ParametersMapValue', maxLength: 51200 })

export type ParametersMapValue = Static<typeof ParametersMapValueSchema>

export const ParametersMapSchema = Type.Record(Type.String(), ParametersMapValueSchema, {
  ref: 'ParametersMap',
})

export type ParametersMap = Static<typeof ParametersMapSchema>

export const CreateDataCatalogInputSchema = Type.Object(
  {
    Name: Type.Intersect([
      CatalogNameStringSchema,
      Type.Any({
        description:
          'The name of the data catalog to create. The catalog name must be unique for the Amazon Web Services account and can use a maximum of 127 alphanumeric, underscore, at sign, or hyphen characters. The remainder of the length constraint of 256 is reserved for use by Athena.',
      }),
    ]),
    Type: Type.Intersect([
      DataCatalogTypeSchema,
      Type.Any({
        description:
          'The type of data catalog to create: <code>LAMBDA</code> for a federated catalog, <code>HIVE</code> for an external hive metastore, or <code>GLUE</code> for an Glue Data Catalog.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'A description of the data catalog to be created.' }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersMapSchema,
        Type.Any({
          description:
            '<p>Specifies the Lambda function or functions to use for creating the data catalog. This is a mapping whose values depend on the catalog type. </p> <ul> <li> <p>For the <code>HIVE</code> data catalog type, use the following syntax. The <code>metadata-function</code> parameter is required. <code>The sdk-version</code> parameter is optional and defaults to the currently supported version.</p> <p> <code>metadata-function=<i>lambda_arn</i>, sdk-version=<i>version_number</i> </code> </p> </li> <li> <p>For the <code>LAMBDA</code> data catalog type, use one of the following sets of required parameters, but not both.</p> <ul> <li> <p>If you have one Lambda function that processes metadata and another for reading the actual data, use the following syntax. Both parameters are required.</p> <p> <code>metadata-function=<i>lambda_arn</i>, record-function=<i>lambda_arn</i> </code> </p> </li> <li> <p> If you have a composite Lambda function that processes both metadata and data, use the following syntax to specify your Lambda function.</p> <p> <code>function=<i>lambda_arn</i> </code> </p> </li> </ul> </li> <li> <p>The <code>GLUE</code> type takes a catalog ID parameter and is required. The <code> <i>catalog_id</i> </code> is the account ID of the Amazon Web Services account to which the Glue Data Catalog belongs.</p> <p> <code>catalog-id=<i>catalog_id</i> </code> </p> <ul> <li> <p>The <code>GLUE</code> data catalog type also applies to the default <code>AwsDataCatalog</code> that already exists in your account, of which you can have only one and cannot modify.</p> </li> <li> <p>Queries that specify a Glue Data Catalog other than the default <code>AwsDataCatalog</code> must be run on Athena engine version 2.</p> </li> <li> <p>In Regions where Athena engine version 2 is not available, creating new Glue data catalogs results in an <code>INVALID_INPUT</code> error.</p> </li> </ul> </li> </ul>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description: 'A list of comma separated tags to add to the data catalog that is created.',
        }),
      ]),
    ),
  },
  { ref: 'CreateDataCatalogInput' },
)

export type CreateDataCatalogInput = Static<typeof CreateDataCatalogInputSchema>

export const CreateNamedQueryOutputSchema = Type.Object(
  {
    NamedQueryId: Type.Optional(
      Type.Intersect([
        NamedQueryIdSchema,
        Type.Any({ description: 'The unique ID of the query.' }),
      ]),
    ),
  },
  { ref: 'CreateNamedQueryOutput' },
)

export type CreateNamedQueryOutput = Static<typeof CreateNamedQueryOutputSchema>

export const IdempotencyTokenSchema = Type.String({
  ref: 'IdempotencyToken',
  minLength: 32,
  maxLength: 128,
})

export type IdempotencyToken = Static<typeof IdempotencyTokenSchema>

export const CreateNamedQueryInputSchema = Type.Object(
  {
    Name: Type.Intersect([NameStringSchema, Type.Any({ description: 'The query name.' })]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'The query description.' }),
      ]),
    ),
    Database: Type.Intersect([
      DatabaseStringSchema,
      Type.Any({ description: 'The database to which the query belongs.' }),
    ]),
    QueryString: Type.Intersect([
      QueryStringSchema,
      Type.Any({ description: 'The contents of the query with all query statements.' }),
    ]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        IdempotencyTokenSchema,
        Type.Any({
          description:
            '<p>A unique case-sensitive string used to ensure the request to create the query is idempotent (executes only once). If another <code>CreateNamedQuery</code> request is received, the same response is returned and another query is not created. If a parameter has changed, for example, the <code>QueryString</code>, an error is returned.</p> <important> <p>This token is listed as not required because Amazon Web Services SDKs (for example the Amazon Web Services SDK for Java) auto-generate the token for users. If you are not using the Amazon Web Services SDK or the Amazon Web Services CLI, you must provide this token or the action will fail.</p> </important>',
        }),
      ]),
    ),
    WorkGroup: Type.Optional(
      Type.Intersect([
        WorkGroupNameSchema,
        Type.Any({
          description: 'The name of the workgroup in which the named query is being created.',
        }),
      ]),
    ),
  },
  { ref: 'CreateNamedQueryInput' },
)

export type CreateNamedQueryInput = Static<typeof CreateNamedQueryInputSchema>

export const NotebookIdSchema = Type.String({
  ref: 'NotebookId',
  pattern: '[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}',
  minLength: 1,
  maxLength: 36,
})

export type NotebookId = Static<typeof NotebookIdSchema>

export const CreateNotebookOutputSchema = Type.Object(
  {
    NotebookId: Type.Optional(
      Type.Intersect([
        NotebookIdSchema,
        Type.Any({ description: 'A unique identifier for the notebook.' }),
      ]),
    ),
  },
  { ref: 'CreateNotebookOutput' },
)

export type CreateNotebookOutput = Static<typeof CreateNotebookOutputSchema>

export const NotebookNameSchema = Type.String({ ref: 'NotebookName', minLength: 1, maxLength: 255 })

export type NotebookName = Static<typeof NotebookNameSchema>

export const ClientRequestTokenSchema = Type.String({
  ref: 'ClientRequestToken',
  pattern: '[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}',
  minLength: 1,
  maxLength: 36,
})

export type ClientRequestToken = Static<typeof ClientRequestTokenSchema>

export const CreateNotebookInputSchema = Type.Object(
  {
    WorkGroup: Type.Intersect([
      WorkGroupNameSchema,
      Type.Any({
        description:
          'The name of the Spark enabled workgroup in which the notebook will be created.',
      }),
    ]),
    Name: Type.Intersect([
      NotebookNameSchema,
      Type.Any({
        description:
          'The name of the <code>ipynb</code> file to be created in the Spark workgroup, without the <code>.ipynb</code> extension.',
      }),
    ]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            '<p>A unique case-sensitive string used to ensure the request to create the notebook is idempotent (executes only once).</p> <important> <p>This token is listed as not required because Amazon Web Services SDKs (for example the Amazon Web Services SDK for Java) auto-generate the token for you. If you are not using the Amazon Web Services SDK or the Amazon Web Services CLI, you must provide this token or the action will fail.</p> </important>',
        }),
      ]),
    ),
  },
  { ref: 'CreateNotebookInput' },
)

export type CreateNotebookInput = Static<typeof CreateNotebookInputSchema>

export const TooManyRequestsExceptionSchema = Type.Any({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = Static<typeof TooManyRequestsExceptionSchema>

export const CreatePreparedStatementOutputSchema = Type.Object(
  {},
  { ref: 'CreatePreparedStatementOutput' },
)

export type CreatePreparedStatementOutput = Static<typeof CreatePreparedStatementOutputSchema>

export const CreatePreparedStatementInputSchema = Type.Object(
  {
    StatementName: Type.Intersect([
      StatementNameSchema,
      Type.Any({ description: 'The name of the prepared statement.' }),
    ]),
    WorkGroup: Type.Intersect([
      WorkGroupNameSchema,
      Type.Any({
        description: 'The name of the workgroup to which the prepared statement belongs.',
      }),
    ]),
    QueryStatement: Type.Intersect([
      QueryStringSchema,
      Type.Any({ description: 'The query string for the prepared statement.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'The description of the prepared statement.' }),
      ]),
    ),
  },
  { ref: 'CreatePreparedStatementInput' },
)

export type CreatePreparedStatementInput = Static<typeof CreatePreparedStatementInputSchema>

export const AuthTokenSchema = Type.String({ ref: 'AuthToken', maxLength: 2048 })

export type AuthToken = Static<typeof AuthTokenSchema>

export const CreatePresignedNotebookUrlResponseSchema = Type.Object(
  {
    NotebookUrl: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The URL of the notebook. The URL includes the authentication token and notebook file name and points directly to the opened notebook.',
      }),
    ]),
    AuthToken: Type.Intersect([
      AuthTokenSchema,
      Type.Any({ description: 'The authentication token for the notebook.' }),
    ]),
    AuthTokenExpirationTime: Type.Intersect([
      LongSchema,
      Type.Any({ description: 'The UTC epoch time when the authentication token expires.' }),
    ]),
  },
  { ref: 'CreatePresignedNotebookUrlResponse' },
)

export type CreatePresignedNotebookUrlResponse = Static<
  typeof CreatePresignedNotebookUrlResponseSchema
>

export const SessionIdSchema = Type.String({ ref: 'SessionId', minLength: 1, maxLength: 256 })

export type SessionId = Static<typeof SessionIdSchema>

export const CreatePresignedNotebookUrlRequestSchema = Type.Object(
  { SessionId: Type.Intersect([SessionIdSchema, Type.Any({ description: 'The session ID.' })]) },
  { ref: 'CreatePresignedNotebookUrlRequest' },
)

export type CreatePresignedNotebookUrlRequest = Static<
  typeof CreatePresignedNotebookUrlRequestSchema
>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const CreateWorkGroupOutputSchema = Type.Object({}, { ref: 'CreateWorkGroupOutput' })

export type CreateWorkGroupOutput = Static<typeof CreateWorkGroupOutputSchema>

export const BoxedBooleanSchema = Type.Boolean({ ref: 'BoxedBoolean' })

export type BoxedBoolean = Static<typeof BoxedBooleanSchema>

export const BytesScannedCutoffValueSchema = Type.Integer({
  ref: 'BytesScannedCutoffValue',
  minimum: 10000000,
})

export type BytesScannedCutoffValue = Static<typeof BytesScannedCutoffValueSchema>

export const RoleArnSchema = Type.String({
  ref: 'RoleArn',
  pattern: '^arn:aws[a-z\\-]*:iam::\\d{12}:role/?[a-zA-Z_0-9+=,.@\\-_/]+$',
  minLength: 20,
  maxLength: 2048,
})

export type RoleArn = Static<typeof RoleArnSchema>

export const KmsKeySchema = Type.String({
  ref: 'KmsKey',
  pattern:
    '^arn:aws[a-z\\-]*:kms:([a-z0-9\\-]+):\\d{12}:key/?[a-zA-Z_0-9+=,.@\\-_/]+$|^arn:aws[a-z\\-]*:kms:([a-z0-9\\-]+):\\d{12}:alias/?[a-zA-Z_0-9+=,.@\\-_/]+$|^alias/[a-zA-Z0-9/_-]+$|[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}',
  minLength: 1,
  maxLength: 2048,
})

export type KmsKey = Static<typeof KmsKeySchema>

export const CustomerContentEncryptionConfigurationSchema = Type.Object(
  {
    KmsKey: Type.Intersect([
      KmsKeySchema,
      Type.Any({
        description: "The KMS key that is used to encrypt the user's data stores in Athena.",
      }),
    ]),
  },
  {
    ref: 'CustomerContentEncryptionConfiguration',
    description:
      "Specifies the KMS key that is used to encrypt the user's data stores in Athena. This setting does not apply to Athena SQL workgroups.",
  },
)

export type CustomerContentEncryptionConfiguration = Static<
  typeof CustomerContentEncryptionConfigurationSchema
>

export const WorkGroupConfigurationSchema = Type.Object(
  {
    ResultConfiguration: Type.Optional(
      Type.Intersect([
        ResultConfigurationSchema,
        Type.Any({
          description:
            'The configuration for the workgroup, which includes the location in Amazon S3 where query and calculation results are stored and the encryption option, if any, used for query and calculation results. To run the query, you must specify the query results location using one of the ways: either in the workgroup using this setting, or for individual queries (client-side), using <a>ResultConfiguration$OutputLocation</a>. If none of them is set, Athena issues an error that no output location is provided. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/querying.html">Working with query results, recent queries, and output files</a>.',
        }),
      ]),
    ),
    EnforceWorkGroupConfiguration: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'If set to "true", the settings for the workgroup override client-side settings. If set to "false", client-side settings are used. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/workgroups-settings-override.html">Workgroup Settings Override Client-Side Settings</a>.',
        }),
      ]),
    ),
    PublishCloudWatchMetricsEnabled: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'Indicates that the Amazon CloudWatch metrics are enabled for the workgroup.',
        }),
      ]),
    ),
    BytesScannedCutoffPerQuery: Type.Optional(
      Type.Intersect([
        BytesScannedCutoffValueSchema,
        Type.Any({
          description:
            'The upper data usage limit (cutoff) for the amount of bytes a single query in a workgroup is allowed to scan.',
        }),
      ]),
    ),
    RequesterPaysEnabled: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'If set to <code>true</code>, allows members assigned to a workgroup to reference Amazon S3 Requester Pays buckets in queries. If set to <code>false</code>, workgroup members cannot query data from Requester Pays buckets, and queries that retrieve data from Requester Pays buckets cause an error. The default is <code>false</code>. For more information about Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/RequesterPaysBuckets.html">Requester Pays Buckets</a> in the <i>Amazon Simple Storage Service Developer Guide</i>.',
        }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        EngineVersionSchema,
        Type.Any({
          description:
            'The engine version that all queries running on the workgroup use. Queries on the <code>AmazonAthenaPreviewFunctionality</code> workgroup run on the preview engine regardless of this setting.',
        }),
      ]),
    ),
    AdditionalConfiguration: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description:
            'Specifies a user defined JSON string that is passed to the notebook engine.',
        }),
      ]),
    ),
    ExecutionRole: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({ description: "Role used in a session for accessing the user's resources." }),
      ]),
    ),
    CustomerContentEncryptionConfiguration: Type.Optional(
      Type.Intersect([
        CustomerContentEncryptionConfigurationSchema,
        Type.Any({
          description:
            "Specifies the KMS key that is used to encrypt the user's data stores in Athena. This setting does not apply to Athena SQL workgroups.",
        }),
      ]),
    ),
    EnableMinimumEncryptionConfiguration: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            '<p>Enforces a minimal level of encryption for the workgroup for query and calculation results that are written to Amazon S3. When enabled, workgroup users can set encryption only to the minimum level set by the administrator or higher when they submit queries.</p> <p>The <code>EnforceWorkGroupConfiguration</code> setting takes precedence over the <code>EnableMinimumEncryptionConfiguration</code> flag. This means that if <code>EnforceWorkGroupConfiguration</code> is true, the <code>EnableMinimumEncryptionConfiguration</code> flag is ignored, and the workgroup configuration for encryption is used.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'WorkGroupConfiguration',
    description:
      'The configuration of the workgroup, which includes the location in Amazon S3 where query and calculation results are stored, the encryption option, if any, used for query and calculation results, whether the Amazon CloudWatch Metrics are enabled for the workgroup and whether workgroup settings override query settings, and the data usage limits for the amount of data scanned per query or per workgroup. The workgroup settings override is specified in <code>EnforceWorkGroupConfiguration</code> (true/false) in the <code>WorkGroupConfiguration</code>. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a>. ',
  },
)

export type WorkGroupConfiguration = Static<typeof WorkGroupConfigurationSchema>

export const WorkGroupDescriptionStringSchema = Type.String({
  ref: 'WorkGroupDescriptionString',
  minLength: 0,
  maxLength: 1024,
})

export type WorkGroupDescriptionString = Static<typeof WorkGroupDescriptionStringSchema>

export const CreateWorkGroupInputSchema = Type.Object(
  {
    Name: Type.Intersect([WorkGroupNameSchema, Type.Any({ description: 'The workgroup name.' })]),
    Configuration: Type.Optional(
      Type.Intersect([
        WorkGroupConfigurationSchema,
        Type.Any({
          description:
            "Contains configuration information for creating an Athena SQL workgroup or Spark enabled Athena workgroup. Athena SQL workgroup configuration includes the location in Amazon S3 where query and calculation results are stored, the encryption configuration, if any, used for encrypting query results, whether the Amazon CloudWatch Metrics are enabled for the workgroup, the limit for the amount of bytes scanned (cutoff) per query, if it is specified, and whether workgroup's settings (specified with <code>EnforceWorkGroupConfiguration</code>) in the <code>WorkGroupConfiguration</code> override client-side settings. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a>.",
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        WorkGroupDescriptionStringSchema,
        Type.Any({ description: 'The workgroup description.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description: 'A list of comma separated tags to add to the workgroup that is created.',
        }),
      ]),
    ),
  },
  { ref: 'CreateWorkGroupInput' },
)

export type CreateWorkGroupInput = Static<typeof CreateWorkGroupInputSchema>

export const DeleteCapacityReservationOutputSchema = Type.Object(
  {},
  { ref: 'DeleteCapacityReservationOutput' },
)

export type DeleteCapacityReservationOutput = Static<typeof DeleteCapacityReservationOutputSchema>

export const DeleteCapacityReservationInputSchema = Type.Object(
  {
    Name: Type.Intersect([
      CapacityReservationNameSchema,
      Type.Any({ description: 'The name of the capacity reservation to delete.' }),
    ]),
  },
  { ref: 'DeleteCapacityReservationInput' },
)

export type DeleteCapacityReservationInput = Static<typeof DeleteCapacityReservationInputSchema>

export const DeleteDataCatalogOutputSchema = Type.Object({}, { ref: 'DeleteDataCatalogOutput' })

export type DeleteDataCatalogOutput = Static<typeof DeleteDataCatalogOutputSchema>

export const DeleteDataCatalogInputSchema = Type.Object(
  {
    Name: Type.Intersect([
      CatalogNameStringSchema,
      Type.Any({ description: 'The name of the data catalog to delete.' }),
    ]),
  },
  { ref: 'DeleteDataCatalogInput' },
)

export type DeleteDataCatalogInput = Static<typeof DeleteDataCatalogInputSchema>

export const DeleteNamedQueryOutputSchema = Type.Object({}, { ref: 'DeleteNamedQueryOutput' })

export type DeleteNamedQueryOutput = Static<typeof DeleteNamedQueryOutputSchema>

export const DeleteNamedQueryInputSchema = Type.Object(
  {
    NamedQueryId: Type.Intersect([
      NamedQueryIdSchema,
      Type.Any({ description: 'The unique ID of the query to delete.' }),
    ]),
  },
  { ref: 'DeleteNamedQueryInput' },
)

export type DeleteNamedQueryInput = Static<typeof DeleteNamedQueryInputSchema>

export const DeleteNotebookOutputSchema = Type.Object({}, { ref: 'DeleteNotebookOutput' })

export type DeleteNotebookOutput = Static<typeof DeleteNotebookOutputSchema>

export const DeleteNotebookInputSchema = Type.Object(
  {
    NotebookId: Type.Intersect([
      NotebookIdSchema,
      Type.Any({ description: 'The ID of the notebook to delete.' }),
    ]),
  },
  { ref: 'DeleteNotebookInput' },
)

export type DeleteNotebookInput = Static<typeof DeleteNotebookInputSchema>

export const DeletePreparedStatementOutputSchema = Type.Object(
  {},
  { ref: 'DeletePreparedStatementOutput' },
)

export type DeletePreparedStatementOutput = Static<typeof DeletePreparedStatementOutputSchema>

export const DeletePreparedStatementInputSchema = Type.Object(
  {
    StatementName: Type.Intersect([
      StatementNameSchema,
      Type.Any({ description: 'The name of the prepared statement to delete.' }),
    ]),
    WorkGroup: Type.Intersect([
      WorkGroupNameSchema,
      Type.Any({ description: 'The workgroup to which the statement to be deleted belongs.' }),
    ]),
  },
  { ref: 'DeletePreparedStatementInput' },
)

export type DeletePreparedStatementInput = Static<typeof DeletePreparedStatementInputSchema>

export const DeleteWorkGroupOutputSchema = Type.Object({}, { ref: 'DeleteWorkGroupOutput' })

export type DeleteWorkGroupOutput = Static<typeof DeleteWorkGroupOutputSchema>

export const DeleteWorkGroupInputSchema = Type.Object(
  {
    WorkGroup: Type.Intersect([
      WorkGroupNameSchema,
      Type.Any({ description: 'The unique name of the workgroup to delete.' }),
    ]),
    RecursiveDeleteOption: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'The option to delete the workgroup and its contents even if the workgroup contains any named queries, query executions, or notebooks.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteWorkGroupInput' },
)

export type DeleteWorkGroupInput = Static<typeof DeleteWorkGroupInputSchema>

export const NotebookTypeSchema = Type.Literal('IPYNB', { ref: 'NotebookType' })

export type NotebookType = Static<typeof NotebookTypeSchema>

export const NotebookMetadataSchema = Type.Object(
  {
    NotebookId: Type.Optional(
      Type.Intersect([NotebookIdSchema, Type.Any({ description: 'The notebook ID.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([NotebookNameSchema, Type.Any({ description: 'The name of the notebook.' })]),
    ),
    WorkGroup: Type.Optional(
      Type.Intersect([
        WorkGroupNameSchema,
        Type.Any({
          description: 'The name of the Spark enabled workgroup to which the notebook belongs.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time when the notebook was created.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        NotebookTypeSchema,
        Type.Any({
          description:
            'The type of notebook. Currently, the only valid type is <code>IPYNB</code>.',
        }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time when the notebook was last modified.' }),
      ]),
    ),
  },
  {
    ref: 'NotebookMetadata',
    description:
      'Contains metadata for notebook, including the notebook name, ID, workgroup, and time created.',
  },
)

export type NotebookMetadata = Static<typeof NotebookMetadataSchema>

export const PayloadSchema = Type.String({ ref: 'Payload', minLength: 1, maxLength: 10485760 })

export type Payload = Static<typeof PayloadSchema>

export const ExportNotebookOutputSchema = Type.Object(
  {
    NotebookMetadata: Type.Optional(
      Type.Intersect([
        NotebookMetadataSchema,
        Type.Any({
          description:
            'The notebook metadata, including notebook ID, notebook name, and workgroup name.',
        }),
      ]),
    ),
    Payload: Type.Optional(
      Type.Intersect([
        PayloadSchema,
        Type.Any({ description: 'The content of the exported notebook.' }),
      ]),
    ),
  },
  { ref: 'ExportNotebookOutput' },
)

export type ExportNotebookOutput = Static<typeof ExportNotebookOutputSchema>

export const ExportNotebookInputSchema = Type.Object(
  {
    NotebookId: Type.Intersect([
      NotebookIdSchema,
      Type.Any({ description: 'The ID of the notebook to export.' }),
    ]),
  },
  { ref: 'ExportNotebookInput' },
)

export type ExportNotebookInput = Static<typeof ExportNotebookInputSchema>

export const CalculationExecutionIdSchema = Type.String({
  ref: 'CalculationExecutionId',
  minLength: 1,
  maxLength: 36,
})

export type CalculationExecutionId = Static<typeof CalculationExecutionIdSchema>

export const S3UriSchema = Type.String({
  ref: 'S3Uri',
  pattern: '^(https|s3|S3)://([^/]+)/?(.*)$',
  maxLength: 1024,
})

export type S3Uri = Static<typeof S3UriSchema>

export const CalculationExecutionStateSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('CREATED'),
    Type.Literal('QUEUED'),
    Type.Literal('RUNNING'),
    Type.Literal('CANCELING'),
    Type.Literal('CANCELED'),
    Type.Literal('COMPLETED'),
    Type.Literal('FAILED'),
  ],
  { ref: 'CalculationExecutionState' },
)

export type CalculationExecutionState = Static<typeof CalculationExecutionStateSchema>

export const CalculationStatusSchema = Type.Object(
  {
    SubmissionDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description: 'The date and time the calculation was submitted for processing.',
        }),
      ]),
    ),
    CompletionDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time the calculation completed processing.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        CalculationExecutionStateSchema,
        Type.Any({
          description:
            '<p>The state of the calculation execution. A description of each state follows.</p> <p> <code>CREATING</code> - The calculation is in the process of being created.</p> <p> <code>CREATED</code> - The calculation has been created and is ready to run.</p> <p> <code>QUEUED</code> - The calculation has been queued for processing.</p> <p> <code>RUNNING</code> - The calculation is running.</p> <p> <code>CANCELING</code> - A request to cancel the calculation has been received and the system is working to stop it.</p> <p> <code>CANCELED</code> - The calculation is no longer running as the result of a cancel request.</p> <p> <code>COMPLETED</code> - The calculation has completed without error.</p> <p> <code>FAILED</code> - The calculation failed and is no longer running.</p>',
        }),
      ]),
    ),
    StateChangeReason: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({
          description:
            'The reason for the calculation state change (for example, the calculation was canceled because the session was terminated).',
        }),
      ]),
    ),
  },
  {
    ref: 'CalculationStatus',
    description: 'Contains information about the status of a notebook calculation.',
  },
)

export type CalculationStatus = Static<typeof CalculationStatusSchema>

export const CalculationStatisticsSchema = Type.Object(
  {
    DpuExecutionInMillis: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The data processing unit execution time in milliseconds for the calculation.',
        }),
      ]),
    ),
    Progress: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'The progress of the calculation.' }),
      ]),
    ),
  },
  { ref: 'CalculationStatistics', description: 'Contains statistics for a notebook calculation.' },
)

export type CalculationStatistics = Static<typeof CalculationStatisticsSchema>

export const CalculationResultTypeSchema = Type.String({
  ref: 'CalculationResultType',
  pattern: '\\w+\\/[-+.\\w]+',
  minLength: 1,
  maxLength: 256,
})

export type CalculationResultType = Static<typeof CalculationResultTypeSchema>

export const CalculationResultSchema = Type.Object(
  {
    StdOutS3Uri: Type.Optional(
      Type.Intersect([
        S3UriSchema,
        Type.Any({
          description:
            'The Amazon S3 location of the <code>stdout</code> file for the calculation.',
        }),
      ]),
    ),
    StdErrorS3Uri: Type.Optional(
      Type.Intersect([
        S3UriSchema,
        Type.Any({
          description:
            'The Amazon S3 location of the <code>stderr</code> error messages file for the calculation.',
        }),
      ]),
    ),
    ResultS3Uri: Type.Optional(
      Type.Intersect([
        S3UriSchema,
        Type.Any({
          description: 'The Amazon S3 location of the folder for the calculation results.',
        }),
      ]),
    ),
    ResultType: Type.Optional(
      Type.Intersect([
        CalculationResultTypeSchema,
        Type.Any({ description: 'The data format of the calculation result.' }),
      ]),
    ),
  },
  {
    ref: 'CalculationResult',
    description: 'Contains information about an application-specific calculation result.',
  },
)

export type CalculationResult = Static<typeof CalculationResultSchema>

export const GetCalculationExecutionResponseSchema = Type.Object(
  {
    CalculationExecutionId: Type.Optional(
      Type.Intersect([
        CalculationExecutionIdSchema,
        Type.Any({ description: 'The calculation execution UUID.' }),
      ]),
    ),
    SessionId: Type.Optional(
      Type.Intersect([
        SessionIdSchema,
        Type.Any({ description: 'The session ID that the calculation ran in.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'The description of the calculation execution.' }),
      ]),
    ),
    WorkingDirectory: Type.Optional(
      Type.Intersect([
        S3UriSchema,
        Type.Any({
          description: 'The Amazon S3 location in which calculation results are stored.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        CalculationStatusSchema,
        Type.Any({ description: 'Contains information about the status of the calculation.' }),
      ]),
    ),
    Statistics: Type.Optional(
      Type.Intersect([
        CalculationStatisticsSchema,
        Type.Any({
          description:
            'Contains information about the data processing unit (DPU) execution time and progress. This field is populated only when statistics are available.',
        }),
      ]),
    ),
    Result: Type.Optional(
      Type.Intersect([
        CalculationResultSchema,
        Type.Any({
          description:
            'Contains result information. This field is populated only if the calculation is completed.',
        }),
      ]),
    ),
  },
  { ref: 'GetCalculationExecutionResponse' },
)

export type GetCalculationExecutionResponse = Static<typeof GetCalculationExecutionResponseSchema>

export const GetCalculationExecutionRequestSchema = Type.Object(
  {
    CalculationExecutionId: Type.Intersect([
      CalculationExecutionIdSchema,
      Type.Any({ description: 'The calculation execution UUID.' }),
    ]),
  },
  { ref: 'GetCalculationExecutionRequest' },
)

export type GetCalculationExecutionRequest = Static<typeof GetCalculationExecutionRequestSchema>

export const CodeBlockSchema = Type.String({ ref: 'CodeBlock', maxLength: 68000 })

export type CodeBlock = Static<typeof CodeBlockSchema>

export const GetCalculationExecutionCodeResponseSchema = Type.Object(
  {
    CodeBlock: Type.Optional(
      Type.Intersect([
        CodeBlockSchema,
        Type.Any({ description: 'The unencrypted code that was executed for the calculation.' }),
      ]),
    ),
  },
  { ref: 'GetCalculationExecutionCodeResponse' },
)

export type GetCalculationExecutionCodeResponse = Static<
  typeof GetCalculationExecutionCodeResponseSchema
>

export const GetCalculationExecutionCodeRequestSchema = Type.Object(
  {
    CalculationExecutionId: Type.Intersect([
      CalculationExecutionIdSchema,
      Type.Any({ description: 'The calculation execution UUID.' }),
    ]),
  },
  { ref: 'GetCalculationExecutionCodeRequest' },
)

export type GetCalculationExecutionCodeRequest = Static<
  typeof GetCalculationExecutionCodeRequestSchema
>

export const GetCalculationExecutionStatusResponseSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        CalculationStatusSchema,
        Type.Any({ description: 'Contains information about the calculation execution status.' }),
      ]),
    ),
    Statistics: Type.Optional(
      Type.Intersect([
        CalculationStatisticsSchema,
        Type.Any({
          description: 'Contains information about the DPU execution time and progress.',
        }),
      ]),
    ),
  },
  { ref: 'GetCalculationExecutionStatusResponse' },
)

export type GetCalculationExecutionStatusResponse = Static<
  typeof GetCalculationExecutionStatusResponseSchema
>

export const GetCalculationExecutionStatusRequestSchema = Type.Object(
  {
    CalculationExecutionId: Type.Intersect([
      CalculationExecutionIdSchema,
      Type.Any({ description: 'The calculation execution UUID.' }),
    ]),
  },
  { ref: 'GetCalculationExecutionStatusRequest' },
)

export type GetCalculationExecutionStatusRequest = Static<
  typeof GetCalculationExecutionStatusRequestSchema
>

export const WorkGroupNamesListSchema = Type.Array(WorkGroupNameSchema, {
  ref: 'WorkGroupNamesList',
})

export type WorkGroupNamesList = Static<typeof WorkGroupNamesListSchema>

export const CapacityAssignmentSchema = Type.Object(
  {
    WorkGroupNames: Type.Optional(
      Type.Intersect([
        WorkGroupNamesListSchema,
        Type.Any({ description: 'The list of workgroup names for the capacity assignment.' }),
      ]),
    ),
  },
  {
    ref: 'CapacityAssignment',
    description: 'A mapping between one or more workgroups and a capacity reservation.',
  },
)

export type CapacityAssignment = Static<typeof CapacityAssignmentSchema>

export const CapacityAssignmentsListSchema = Type.Array(CapacityAssignmentSchema, {
  ref: 'CapacityAssignmentsList',
})

export type CapacityAssignmentsList = Static<typeof CapacityAssignmentsListSchema>

export const CapacityAssignmentConfigurationSchema = Type.Object(
  {
    CapacityReservationName: Type.Optional(
      Type.Intersect([
        CapacityReservationNameSchema,
        Type.Any({
          description:
            'The name of the reservation that the capacity assignment configuration is for.',
        }),
      ]),
    ),
    CapacityAssignments: Type.Optional(
      Type.Intersect([
        CapacityAssignmentsListSchema,
        Type.Any({
          description:
            'The list of assignments that make up the capacity assignment configuration.',
        }),
      ]),
    ),
  },
  {
    ref: 'CapacityAssignmentConfiguration',
    description:
      'Assigns Athena workgroups (and hence their queries) to capacity reservations. A capacity reservation can have only one capacity assignment configuration, but the capacity assignment configuration can be made up of multiple individual assignments. Each assignment specifies how Athena queries can consume capacity from the capacity reservation that their workgroup is mapped to.',
  },
)

export type CapacityAssignmentConfiguration = Static<typeof CapacityAssignmentConfigurationSchema>

export const GetCapacityAssignmentConfigurationOutputSchema = Type.Object(
  {
    CapacityAssignmentConfiguration: Type.Intersect([
      CapacityAssignmentConfigurationSchema,
      Type.Any({
        description:
          'The requested capacity assignment configuration for the specified capacity reservation.',
      }),
    ]),
  },
  { ref: 'GetCapacityAssignmentConfigurationOutput' },
)

export type GetCapacityAssignmentConfigurationOutput = Static<
  typeof GetCapacityAssignmentConfigurationOutputSchema
>

export const GetCapacityAssignmentConfigurationInputSchema = Type.Object(
  {
    CapacityReservationName: Type.Intersect([
      CapacityReservationNameSchema,
      Type.Any({
        description:
          'The name of the capacity reservation to retrieve the capacity assignment configuration for.',
      }),
    ]),
  },
  { ref: 'GetCapacityAssignmentConfigurationInput' },
)

export type GetCapacityAssignmentConfigurationInput = Static<
  typeof GetCapacityAssignmentConfigurationInputSchema
>

export const CapacityReservationStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('ACTIVE'),
    Type.Literal('CANCELLING'),
    Type.Literal('CANCELLED'),
    Type.Literal('FAILED'),
    Type.Literal('UPDATE_PENDING'),
  ],
  { ref: 'CapacityReservationStatus' },
)

export type CapacityReservationStatus = Static<typeof CapacityReservationStatusSchema>

export const AllocatedDpusIntegerSchema = Type.Integer({ ref: 'AllocatedDpusInteger', minimum: 0 })

export type AllocatedDpusInteger = Static<typeof AllocatedDpusIntegerSchema>

export const CapacityAllocationStatusSchema = Type.Union(
  [Type.Literal('PENDING'), Type.Literal('SUCCEEDED'), Type.Literal('FAILED')],
  { ref: 'CapacityAllocationStatus' },
)

export type CapacityAllocationStatus = Static<typeof CapacityAllocationStatusSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const CapacityAllocationSchema = Type.Object(
  {
    Status: Type.Intersect([
      CapacityAllocationStatusSchema,
      Type.Any({ description: 'The status of the capacity allocation.' }),
    ]),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The status message of the capacity allocation.' }),
      ]),
    ),
    RequestTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the capacity allocation was requested.' }),
    ]),
    RequestCompletionTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time when the capacity allocation request was completed.' }),
      ]),
    ),
  },
  {
    ref: 'CapacityAllocation',
    description:
      'Contains the submission time of a single allocation request for a capacity reservation and the most recent status of the attempted allocation.',
  },
)

export type CapacityAllocation = Static<typeof CapacityAllocationSchema>

export const CapacityReservationSchema = Type.Object(
  {
    Name: Type.Intersect([
      CapacityReservationNameSchema,
      Type.Any({ description: 'The name of the capacity reservation.' }),
    ]),
    Status: Type.Intersect([
      CapacityReservationStatusSchema,
      Type.Any({ description: 'The status of the capacity reservation.' }),
    ]),
    TargetDpus: Type.Intersect([
      TargetDpusIntegerSchema,
      Type.Any({ description: 'The number of data processing units requested.' }),
    ]),
    AllocatedDpus: Type.Intersect([
      AllocatedDpusIntegerSchema,
      Type.Any({ description: 'The number of data processing units currently allocated.' }),
    ]),
    LastAllocation: Type.Optional(CapacityAllocationSchema),
    LastSuccessfulAllocationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time of the most recent capacity allocation that succeeded.',
        }),
      ]),
    ),
    CreationTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The time in UTC epoch millis when the capacity reservation was created.',
      }),
    ]),
  },
  {
    ref: 'CapacityReservation',
    description:
      'A reservation for a specified number of data processing units (DPUs). When a reservation is initially created, it has no DPUs. Athena allocates DPUs until the allocated amount equals the requested amount.',
  },
)

export type CapacityReservation = Static<typeof CapacityReservationSchema>

export const GetCapacityReservationOutputSchema = Type.Object(
  {
    CapacityReservation: Type.Intersect([
      CapacityReservationSchema,
      Type.Any({ description: 'The requested capacity reservation structure.' }),
    ]),
  },
  { ref: 'GetCapacityReservationOutput' },
)

export type GetCapacityReservationOutput = Static<typeof GetCapacityReservationOutputSchema>

export const GetCapacityReservationInputSchema = Type.Object(
  {
    Name: Type.Intersect([
      CapacityReservationNameSchema,
      Type.Any({ description: 'The name of the capacity reservation.' }),
    ]),
  },
  { ref: 'GetCapacityReservationInput' },
)

export type GetCapacityReservationInput = Static<typeof GetCapacityReservationInputSchema>

export const DataCatalogSchema = Type.Object(
  {
    Name: Type.Intersect([
      CatalogNameStringSchema,
      Type.Any({
        description:
          'The name of the data catalog. The catalog name must be unique for the Amazon Web Services account and can use a maximum of 127 alphanumeric, underscore, at sign, or hyphen characters. The remainder of the length constraint of 256 is reserved for use by Athena.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'An optional description of the data catalog.' }),
      ]),
    ),
    Type: Type.Intersect([
      DataCatalogTypeSchema,
      Type.Any({
        description:
          'The type of data catalog to create: <code>LAMBDA</code> for a federated catalog, <code>HIVE</code> for an external hive metastore, or <code>GLUE</code> for an Glue Data Catalog.',
      }),
    ]),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersMapSchema,
        Type.Any({
          description:
            '<p>Specifies the Lambda function or functions to use for the data catalog. This is a mapping whose values depend on the catalog type. </p> <ul> <li> <p>For the <code>HIVE</code> data catalog type, use the following syntax. The <code>metadata-function</code> parameter is required. <code>The sdk-version</code> parameter is optional and defaults to the currently supported version.</p> <p> <code>metadata-function=<i>lambda_arn</i>, sdk-version=<i>version_number</i> </code> </p> </li> <li> <p>For the <code>LAMBDA</code> data catalog type, use one of the following sets of required parameters, but not both.</p> <ul> <li> <p>If you have one Lambda function that processes metadata and another for reading the actual data, use the following syntax. Both parameters are required.</p> <p> <code>metadata-function=<i>lambda_arn</i>, record-function=<i>lambda_arn</i> </code> </p> </li> <li> <p> If you have a composite Lambda function that processes both metadata and data, use the following syntax to specify your Lambda function.</p> <p> <code>function=<i>lambda_arn</i> </code> </p> </li> </ul> </li> <li> <p>The <code>GLUE</code> type takes a catalog ID parameter and is required. The <code> <i>catalog_id</i> </code> is the account ID of the Amazon Web Services account to which the Glue catalog belongs.</p> <p> <code>catalog-id=<i>catalog_id</i> </code> </p> <ul> <li> <p>The <code>GLUE</code> data catalog type also applies to the default <code>AwsDataCatalog</code> that already exists in your account, of which you can have only one and cannot modify.</p> </li> <li> <p>Queries that specify a Glue Data Catalog other than the default <code>AwsDataCatalog</code> must be run on Athena engine version 2.</p> </li> </ul> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'DataCatalog',
    description:
      '<p>Contains information about a data catalog in an Amazon Web Services account.</p> <note> <p>In the Athena console, data catalogs are listed as "data sources" on the <b>Data sources</b> page under the <b>Data source name</b> column.</p> </note>',
  },
)

export type DataCatalog = Static<typeof DataCatalogSchema>

export const GetDataCatalogOutputSchema = Type.Object(
  {
    DataCatalog: Type.Optional(
      Type.Intersect([DataCatalogSchema, Type.Any({ description: 'The data catalog returned.' })]),
    ),
  },
  { ref: 'GetDataCatalogOutput' },
)

export type GetDataCatalogOutput = Static<typeof GetDataCatalogOutputSchema>

export const GetDataCatalogInputSchema = Type.Object(
  {
    Name: Type.Intersect([
      CatalogNameStringSchema,
      Type.Any({ description: 'The name of the data catalog to return.' }),
    ]),
  },
  { ref: 'GetDataCatalogInput' },
)

export type GetDataCatalogInput = Static<typeof GetDataCatalogInputSchema>

export const DatabaseSchema = Type.Object(
  {
    Name: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the database.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'An optional description of the database.' }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersMapSchema,
        Type.Any({ description: 'A set of custom key/value pairs.' }),
      ]),
    ),
  },
  {
    ref: 'Database',
    description: 'Contains metadata information for a database in a data catalog.',
  },
)

export type Database = Static<typeof DatabaseSchema>

export const GetDatabaseOutputSchema = Type.Object(
  {
    Database: Type.Optional(
      Type.Intersect([DatabaseSchema, Type.Any({ description: 'The database returned.' })]),
    ),
  },
  { ref: 'GetDatabaseOutput' },
)

export type GetDatabaseOutput = Static<typeof GetDatabaseOutputSchema>

export const GetDatabaseInputSchema = Type.Object(
  {
    CatalogName: Type.Intersect([
      CatalogNameStringSchema,
      Type.Any({
        description: 'The name of the data catalog that contains the database to return.',
      }),
    ]),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the database to return.' }),
    ]),
  },
  { ref: 'GetDatabaseInput' },
)

export type GetDatabaseInput = Static<typeof GetDatabaseInputSchema>

export const MetadataExceptionSchema = Type.Any({ ref: 'MetadataException' })

export type MetadataException = Static<typeof MetadataExceptionSchema>

export const GetNamedQueryOutputSchema = Type.Object(
  {
    NamedQuery: Type.Optional(
      Type.Intersect([NamedQuerySchema, Type.Any({ description: 'Information about the query.' })]),
    ),
  },
  { ref: 'GetNamedQueryOutput' },
)

export type GetNamedQueryOutput = Static<typeof GetNamedQueryOutputSchema>

export const GetNamedQueryInputSchema = Type.Object(
  {
    NamedQueryId: Type.Intersect([
      NamedQueryIdSchema,
      Type.Any({
        description: 'The unique ID of the query. Use <a>ListNamedQueries</a> to get query IDs.',
      }),
    ]),
  },
  { ref: 'GetNamedQueryInput' },
)

export type GetNamedQueryInput = Static<typeof GetNamedQueryInputSchema>

export const GetNotebookMetadataOutputSchema = Type.Object(
  {
    NotebookMetadata: Type.Optional(
      Type.Intersect([
        NotebookMetadataSchema,
        Type.Any({ description: 'The metadata that is returned for the specified notebook ID.' }),
      ]),
    ),
  },
  { ref: 'GetNotebookMetadataOutput' },
)

export type GetNotebookMetadataOutput = Static<typeof GetNotebookMetadataOutputSchema>

export const GetNotebookMetadataInputSchema = Type.Object(
  {
    NotebookId: Type.Intersect([
      NotebookIdSchema,
      Type.Any({ description: 'The ID of the notebook whose metadata is to be retrieved.' }),
    ]),
  },
  { ref: 'GetNotebookMetadataInput' },
)

export type GetNotebookMetadataInput = Static<typeof GetNotebookMetadataInputSchema>

export const GetPreparedStatementOutputSchema = Type.Object(
  {
    PreparedStatement: Type.Optional(
      Type.Intersect([
        PreparedStatementSchema,
        Type.Any({ description: 'The name of the prepared statement that was retrieved.' }),
      ]),
    ),
  },
  { ref: 'GetPreparedStatementOutput' },
)

export type GetPreparedStatementOutput = Static<typeof GetPreparedStatementOutputSchema>

export const GetPreparedStatementInputSchema = Type.Object(
  {
    StatementName: Type.Intersect([
      StatementNameSchema,
      Type.Any({ description: 'The name of the prepared statement to retrieve.' }),
    ]),
    WorkGroup: Type.Intersect([
      WorkGroupNameSchema,
      Type.Any({ description: 'The workgroup to which the statement to be retrieved belongs.' }),
    ]),
  },
  { ref: 'GetPreparedStatementInput' },
)

export type GetPreparedStatementInput = Static<typeof GetPreparedStatementInputSchema>

export const GetQueryExecutionOutputSchema = Type.Object(
  {
    QueryExecution: Type.Optional(
      Type.Intersect([
        QueryExecutionSchema,
        Type.Any({ description: 'Information about the query execution.' }),
      ]),
    ),
  },
  { ref: 'GetQueryExecutionOutput' },
)

export type GetQueryExecutionOutput = Static<typeof GetQueryExecutionOutputSchema>

export const GetQueryExecutionInputSchema = Type.Object(
  {
    QueryExecutionId: Type.Intersect([
      QueryExecutionIdSchema,
      Type.Any({ description: 'The unique ID of the query execution.' }),
    ]),
  },
  { ref: 'GetQueryExecutionInput' },
)

export type GetQueryExecutionInput = Static<typeof GetQueryExecutionInputSchema>

export const DatumStringSchema = Type.String({ ref: 'datumString' })

export type DatumString = Static<typeof DatumStringSchema>

export const DatumSchema = Type.Object(
  {
    VarCharValue: Type.Optional(
      Type.Intersect([DatumStringSchema, Type.Any({ description: 'The value of the datum.' })]),
    ),
  },
  { ref: 'Datum', description: 'A piece of data (a field in the table).' },
)

export type Datum = Static<typeof DatumSchema>

export const DatumListSchema = Type.Array(DatumSchema, { ref: 'datumList' })

export type DatumList = Static<typeof DatumListSchema>

export const RowSchema = Type.Object(
  {
    Data: Type.Optional(
      Type.Intersect([
        DatumListSchema,
        Type.Any({ description: 'The data that populates a row in a query result table.' }),
      ]),
    ),
  },
  { ref: 'Row', description: 'The rows that make up a query result table.' },
)

export type Row = Static<typeof RowSchema>

export const RowListSchema = Type.Array(RowSchema, { ref: 'RowList' })

export type RowList = Static<typeof RowListSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const ColumnNullableSchema = Type.Union(
  [Type.Literal('NOT_NULL'), Type.Literal('NULLABLE'), Type.Literal('UNKNOWN')],
  { ref: 'ColumnNullable' },
)

export type ColumnNullable = Static<typeof ColumnNullableSchema>

export const ColumnInfoSchema = Type.Object(
  {
    CatalogName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The catalog to which the query results belong.' }),
      ]),
    ),
    SchemaName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The schema name (database name) to which the query results belong.',
        }),
      ]),
    ),
    TableName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The table name for the query results.' }),
      ]),
    ),
    Name: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the column.' })]),
    Label: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'A column label.' })]),
    ),
    Type: Type.Intersect([StringSchema, Type.Any({ description: 'The data type of the column.' })]),
    Precision: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'For <code>DECIMAL</code> data types, specifies the total number of digits, up to 38. For performance reasons, we recommend up to 18 digits.',
        }),
      ]),
    ),
    Scale: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'For <code>DECIMAL</code> data types, specifies the total number of digits in the fractional part of the value. Defaults to 0.',
        }),
      ]),
    ),
    Nullable: Type.Optional(
      Type.Intersect([
        ColumnNullableSchema,
        Type.Any({ description: "Indicates the column's nullable status." }),
      ]),
    ),
    CaseSensitive: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Indicates whether values in the column are case-sensitive.' }),
      ]),
    ),
  },
  { ref: 'ColumnInfo', description: 'Information about the columns in a query execution result.' },
)

export type ColumnInfo = Static<typeof ColumnInfoSchema>

export const ColumnInfoListSchema = Type.Array(ColumnInfoSchema, { ref: 'ColumnInfoList' })

export type ColumnInfoList = Static<typeof ColumnInfoListSchema>

export const ResultSetMetadataSchema = Type.Object(
  {
    ColumnInfo: Type.Optional(
      Type.Intersect([
        ColumnInfoListSchema,
        Type.Any({
          description: 'Information about the columns returned in a query result metadata.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResultSetMetadata',
    description:
      'The metadata that describes the column structure and data types of a table of query results. To return a <code>ResultSetMetadata</code> object, use <a>GetQueryResults</a>.',
  },
)

export type ResultSetMetadata = Static<typeof ResultSetMetadataSchema>

export const ResultSetSchema = Type.Object(
  {
    Rows: Type.Optional(
      Type.Intersect([RowListSchema, Type.Any({ description: 'The rows in the table.' })]),
    ),
    ResultSetMetadata: Type.Optional(
      Type.Intersect([
        ResultSetMetadataSchema,
        Type.Any({
          description:
            'The metadata that describes the column structure and data types of a table of query results.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResultSet',
    description:
      'The metadata and rows that make up a query result set. The metadata describes the column structure and data types. To return a <code>ResultSet</code> object, use <a>GetQueryResults</a>.',
  },
)

export type ResultSet = Static<typeof ResultSetSchema>

export const TokenSchema = Type.String({ ref: 'Token', minLength: 1, maxLength: 1024 })

export type Token = Static<typeof TokenSchema>

export const GetQueryResultsOutputSchema = Type.Object(
  {
    UpdateCount: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The number of rows inserted with a <code>CREATE TABLE AS SELECT</code> statement. ',
        }),
      ]),
    ),
    ResultSet: Type.Optional(
      Type.Intersect([
        ResultSetSchema,
        Type.Any({ description: 'The results of the query execution.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
      ]),
    ),
  },
  { ref: 'GetQueryResultsOutput' },
)

export type GetQueryResultsOutput = Static<typeof GetQueryResultsOutputSchema>

export const MaxQueryResultsSchema = Type.Integer({
  ref: 'MaxQueryResults',
  minimum: 1,
  maximum: 1000,
})

export type MaxQueryResults = Static<typeof MaxQueryResultsSchema>

export const GetQueryResultsInputSchema = Type.Object(
  {
    QueryExecutionId: Type.Intersect([
      QueryExecutionIdSchema,
      Type.Any({ description: 'The unique ID of the query execution.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxQueryResultsSchema,
        Type.Any({
          description: 'The maximum number of results (rows) to return in this request.',
        }),
      ]),
    ),
  },
  { ref: 'GetQueryResultsInput' },
)

export type GetQueryResultsInput = Static<typeof GetQueryResultsInputSchema>

export const QueryRuntimeStatisticsTimelineSchema = Type.Object(
  {
    QueryQueueTimeInMillis: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The number of milliseconds that the query was in your query queue waiting for resources. Note that if transient errors occur, Athena might automatically add the query back to the queue.',
        }),
      ]),
    ),
    QueryPlanningTimeInMillis: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The number of milliseconds that Athena took to plan the query processing flow. This includes the time spent retrieving table partitions from the data source. Note that because the query engine performs the query planning, query planning time is a subset of engine processing time.',
        }),
      ]),
    ),
    EngineExecutionTimeInMillis: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The number of milliseconds that the query took to execute.' }),
      ]),
    ),
    ServiceProcessingTimeInMillis: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The number of milliseconds that Athena took to finalize and publish the query results after the query engine finished running the query.',
        }),
      ]),
    ),
    TotalExecutionTimeInMillis: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The number of milliseconds that Athena took to run the query.' }),
      ]),
    ),
  },
  {
    ref: 'QueryRuntimeStatisticsTimeline',
    description:
      'Timeline statistics such as query queue time, planning time, execution time, service processing time, and total execution time.',
  },
)

export type QueryRuntimeStatisticsTimeline = Static<typeof QueryRuntimeStatisticsTimelineSchema>

export const QueryRuntimeStatisticsRowsSchema = Type.Object(
  {
    InputRows: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The number of rows read to execute the query.' }),
      ]),
    ),
    InputBytes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The number of bytes read to execute the query.' }),
      ]),
    ),
    OutputBytes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The number of bytes returned by the query.' }),
      ]),
    ),
    OutputRows: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The number of rows returned by the query.' }),
      ]),
    ),
  },
  {
    ref: 'QueryRuntimeStatisticsRows',
    description:
      'Statistics such as input rows and bytes read by the query, rows and bytes output by the query, and the number of rows written by the query.',
  },
)

export type QueryRuntimeStatisticsRows = Static<typeof QueryRuntimeStatisticsRowsSchema>

export const StringListSchema = Type.Array(StringSchema, { ref: 'StringList' })

export type StringList = Static<typeof StringListSchema>

export const QueryStagePlanNodeSchema = Type.Cyclic(
  {
    QueryStagePlanNodesSchema: Type.Array(Type.Ref('QueryStagePlanNodeSchema')),
    QueryStagePlanNodeSchema: Type.Object(
      {
        Name: Type.Optional(
          Type.Intersect([
            StringSchema,
            Type.Any({
              description:
                'Name of the query stage plan that describes the operation this stage is performing as part of query execution.',
            }),
          ]),
        ),
        Identifier: Type.Optional(
          Type.Intersect([
            StringSchema,
            Type.Any({
              description:
                'Information about the operation this query stage plan node is performing.',
            }),
          ]),
        ),
        Children: Type.Optional(
          Type.Intersect([
            Type.Ref('QueryStagePlanNodesSchema'),
            Type.Any({
              description:
                'Stage plan information such as name, identifier, sub plans, and remote sources of child plan nodes/',
            }),
          ]),
        ),
        RemoteSources: Type.Optional(
          Type.Intersect([StringListSchema, Type.Any({ description: 'Source plan node IDs.' })]),
        ),
      },
      {
        description:
          'Stage plan information such as name, identifier, sub plans, and remote sources.',
      },
    ),
  },
  'QueryStagePlanNodeSchema',
  { ref: 'QueryStagePlanNode' },
)

export type QueryStagePlanNode = Static<typeof QueryStagePlanNodeSchema>

export const QueryStagePlanNodesSchema = Type.Cyclic(
  {
    QueryStagePlanNodeSchema: Type.Object(
      {
        Name: Type.Optional(
          Type.Intersect([
            StringSchema,
            Type.Any({
              description:
                'Name of the query stage plan that describes the operation this stage is performing as part of query execution.',
            }),
          ]),
        ),
        Identifier: Type.Optional(
          Type.Intersect([
            StringSchema,
            Type.Any({
              description:
                'Information about the operation this query stage plan node is performing.',
            }),
          ]),
        ),
        Children: Type.Optional(
          Type.Intersect([
            Type.Ref('QueryStagePlanNodesSchema'),
            Type.Any({
              description:
                'Stage plan information such as name, identifier, sub plans, and remote sources of child plan nodes/',
            }),
          ]),
        ),
        RemoteSources: Type.Optional(
          Type.Intersect([StringListSchema, Type.Any({ description: 'Source plan node IDs.' })]),
        ),
      },
      {
        description:
          'Stage plan information such as name, identifier, sub plans, and remote sources.',
      },
    ),
    QueryStagePlanNodesSchema: Type.Array(Type.Ref('QueryStagePlanNodeSchema')),
  },
  'QueryStagePlanNodesSchema',
  { ref: 'QueryStagePlanNodes' },
)

export type QueryStagePlanNodes = Static<typeof QueryStagePlanNodesSchema>

export const QueryStageSchema = Type.Cyclic(
  {
    QueryStagesSchema: Type.Array(Type.Ref('QueryStageSchema')),
    QueryStageSchema: Type.Object(
      {
        StageId: Type.Optional(
          Type.Intersect([LongSchema, Type.Any({ description: 'The identifier for a stage.' })]),
        ),
        State: Type.Optional(
          Type.Intersect([
            StringSchema,
            Type.Any({ description: 'State of the stage after query execution.' }),
          ]),
        ),
        OutputBytes: Type.Optional(
          Type.Intersect([
            LongSchema,
            Type.Any({ description: 'The number of bytes output from the stage after execution.' }),
          ]),
        ),
        OutputRows: Type.Optional(
          Type.Intersect([
            LongSchema,
            Type.Any({ description: 'The number of rows output from the stage after execution.' }),
          ]),
        ),
        InputBytes: Type.Optional(
          Type.Intersect([
            LongSchema,
            Type.Any({ description: 'The number of bytes input into the stage for execution.' }),
          ]),
        ),
        InputRows: Type.Optional(
          Type.Intersect([
            LongSchema,
            Type.Any({ description: 'The number of rows input into the stage for execution.' }),
          ]),
        ),
        ExecutionTime: Type.Optional(
          Type.Intersect([
            LongSchema,
            Type.Any({ description: 'Time taken to execute this stage.' }),
          ]),
        ),
        QueryStagePlan: Type.Optional(
          Type.Intersect([
            QueryStagePlanNodeSchema,
            Type.Any({
              description:
                'Stage plan information such as name, identifier, sub plans, and source stages.',
            }),
          ]),
        ),
        SubStages: Type.Optional(
          Type.Intersect([
            Type.Ref('QueryStagesSchema'),
            Type.Any({
              description: 'List of sub query stages that form this stage execution plan.',
            }),
          ]),
        ),
      },
      {
        description:
          'Stage statistics such as input and output rows and bytes, execution time and stage state. This information also includes substages and the query stage plan.',
      },
    ),
  },
  'QueryStageSchema',
  { ref: 'QueryStage' },
)

export type QueryStage = Static<typeof QueryStageSchema>

export const QueryStagesSchema = Type.Cyclic(
  {
    QueryStageSchema: Type.Object(
      {
        StageId: Type.Optional(
          Type.Intersect([LongSchema, Type.Any({ description: 'The identifier for a stage.' })]),
        ),
        State: Type.Optional(
          Type.Intersect([
            StringSchema,
            Type.Any({ description: 'State of the stage after query execution.' }),
          ]),
        ),
        OutputBytes: Type.Optional(
          Type.Intersect([
            LongSchema,
            Type.Any({ description: 'The number of bytes output from the stage after execution.' }),
          ]),
        ),
        OutputRows: Type.Optional(
          Type.Intersect([
            LongSchema,
            Type.Any({ description: 'The number of rows output from the stage after execution.' }),
          ]),
        ),
        InputBytes: Type.Optional(
          Type.Intersect([
            LongSchema,
            Type.Any({ description: 'The number of bytes input into the stage for execution.' }),
          ]),
        ),
        InputRows: Type.Optional(
          Type.Intersect([
            LongSchema,
            Type.Any({ description: 'The number of rows input into the stage for execution.' }),
          ]),
        ),
        ExecutionTime: Type.Optional(
          Type.Intersect([
            LongSchema,
            Type.Any({ description: 'Time taken to execute this stage.' }),
          ]),
        ),
        QueryStagePlan: Type.Optional(
          Type.Intersect([
            QueryStagePlanNodeSchema,
            Type.Any({
              description:
                'Stage plan information such as name, identifier, sub plans, and source stages.',
            }),
          ]),
        ),
        SubStages: Type.Optional(
          Type.Intersect([
            Type.Ref('QueryStagesSchema'),
            Type.Any({
              description: 'List of sub query stages that form this stage execution plan.',
            }),
          ]),
        ),
      },
      {
        description:
          'Stage statistics such as input and output rows and bytes, execution time and stage state. This information also includes substages and the query stage plan.',
      },
    ),
    QueryStagesSchema: Type.Array(Type.Ref('QueryStageSchema')),
  },
  'QueryStagesSchema',
  { ref: 'QueryStages' },
)

export type QueryStages = Static<typeof QueryStagesSchema>

export const QueryRuntimeStatisticsSchema = Type.Object(
  {
    Timeline: Type.Optional(QueryRuntimeStatisticsTimelineSchema),
    Rows: Type.Optional(QueryRuntimeStatisticsRowsSchema),
    OutputStage: Type.Optional(
      Type.Intersect([
        QueryStageSchema,
        Type.Any({
          description:
            'Stage statistics such as input and output rows and bytes, execution time, and stage state. This information also includes substages and the query stage plan.',
        }),
      ]),
    ),
  },
  {
    ref: 'QueryRuntimeStatistics',
    description:
      'The query execution timeline, statistics on input and output rows and bytes, and the different query stages that form the query execution plan.',
  },
)

export type QueryRuntimeStatistics = Static<typeof QueryRuntimeStatisticsSchema>

export const GetQueryRuntimeStatisticsOutputSchema = Type.Object(
  {
    QueryRuntimeStatistics: Type.Optional(
      Type.Intersect([
        QueryRuntimeStatisticsSchema,
        Type.Any({ description: 'Runtime statistics about the query execution.' }),
      ]),
    ),
  },
  { ref: 'GetQueryRuntimeStatisticsOutput' },
)

export type GetQueryRuntimeStatisticsOutput = Static<typeof GetQueryRuntimeStatisticsOutputSchema>

export const GetQueryRuntimeStatisticsInputSchema = Type.Object(
  {
    QueryExecutionId: Type.Intersect([
      QueryExecutionIdSchema,
      Type.Any({ description: 'The unique ID of the query execution.' }),
    ]),
  },
  { ref: 'GetQueryRuntimeStatisticsInput' },
)

export type GetQueryRuntimeStatisticsInput = Static<typeof GetQueryRuntimeStatisticsInputSchema>

export const CoordinatorDpuSizeSchema = Type.Integer({
  ref: 'CoordinatorDpuSize',
  minimum: 1,
  maximum: 1,
})

export type CoordinatorDpuSize = Static<typeof CoordinatorDpuSizeSchema>

export const MaxConcurrentDpusSchema = Type.Integer({
  ref: 'MaxConcurrentDpus',
  minimum: 2,
  maximum: 5000,
})

export type MaxConcurrentDpus = Static<typeof MaxConcurrentDpusSchema>

export const DefaultExecutorDpuSizeSchema = Type.Integer({
  ref: 'DefaultExecutorDpuSize',
  minimum: 1,
  maximum: 1,
})

export type DefaultExecutorDpuSize = Static<typeof DefaultExecutorDpuSizeSchema>

export const EngineConfigurationSchema = Type.Object(
  {
    CoordinatorDpuSize: Type.Optional(
      Type.Intersect([
        CoordinatorDpuSizeSchema,
        Type.Any({
          description:
            'The number of DPUs to use for the coordinator. A coordinator is a special executor that orchestrates processing work and manages other executors in a notebook session. The default is 1.',
        }),
      ]),
    ),
    MaxConcurrentDpus: Type.Intersect([
      MaxConcurrentDpusSchema,
      Type.Any({ description: 'The maximum number of DPUs that can run concurrently.' }),
    ]),
    DefaultExecutorDpuSize: Type.Optional(
      Type.Intersect([
        DefaultExecutorDpuSizeSchema,
        Type.Any({
          description:
            'The default number of DPUs to use for executors. An executor is the smallest unit of compute that a notebook session can request from Athena. The default is 1.',
        }),
      ]),
    ),
    AdditionalConfigs: Type.Optional(
      Type.Intersect([
        ParametersMapSchema,
        Type.Any({
          description:
            'Contains additional notebook engine <code>MAP&lt;string, string&gt;</code> parameter mappings in the form of key-value pairs. To specify an Athena notebook that the Jupyter server will download and serve, specify a value for the <a>StartSessionRequest$NotebookVersion</a> field, and then add a key named <code>NotebookId</code> to <code>AdditionalConfigs</code> that has the value of the Athena notebook ID.',
        }),
      ]),
    ),
    SparkProperties: Type.Optional(
      Type.Intersect([
        ParametersMapSchema,
        Type.Any({
          description:
            'Specifies custom jar files and Spark properties for use cases like cluster encryption, table formats, and general Spark tuning.',
        }),
      ]),
    ),
  },
  {
    ref: 'EngineConfiguration',
    description:
      'Contains data processing unit (DPU) configuration settings and parameter mappings for a notebook engine.',
  },
)

export type EngineConfiguration = Static<typeof EngineConfigurationSchema>

export const SessionConfigurationSchema = Type.Object(
  {
    ExecutionRole: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({ description: 'The ARN of the execution role used for the session.' }),
      ]),
    ),
    WorkingDirectory: Type.Optional(
      Type.Intersect([
        ResultOutputLocationSchema,
        Type.Any({
          description: 'The Amazon S3 location that stores information for the notebook.',
        }),
      ]),
    ),
    IdleTimeoutSeconds: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The idle timeout in seconds for the session.' }),
      ]),
    ),
    EncryptionConfiguration: Type.Optional(EncryptionConfigurationSchema),
  },
  { ref: 'SessionConfiguration', description: 'Contains session configuration information.' },
)

export type SessionConfiguration = Static<typeof SessionConfigurationSchema>

export const SessionStateSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('CREATED'),
    Type.Literal('IDLE'),
    Type.Literal('BUSY'),
    Type.Literal('TERMINATING'),
    Type.Literal('TERMINATED'),
    Type.Literal('DEGRADED'),
    Type.Literal('FAILED'),
  ],
  { ref: 'SessionState' },
)

export type SessionState = Static<typeof SessionStateSchema>

export const SessionStatusSchema = Type.Object(
  {
    StartDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time that the session started.' }),
      ]),
    ),
    LastModifiedDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The most recent date and time that the session was modified.' }),
      ]),
    ),
    EndDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time that the session ended.' }),
      ]),
    ),
    IdleSinceDateTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({
          description:
            'The date and time starting at which the session became idle. Can be empty if the session is not currently idle.',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        SessionStateSchema,
        Type.Any({
          description:
            '<p>The state of the session. A description of each state follows.</p> <p> <code>CREATING</code> - The session is being started, including acquiring resources.</p> <p> <code>CREATED</code> - The session has been started.</p> <p> <code>IDLE</code> - The session is able to accept a calculation.</p> <p> <code>BUSY</code> - The session is processing another task and is unable to accept a calculation.</p> <p> <code>TERMINATING</code> - The session is in the process of shutting down.</p> <p> <code>TERMINATED</code> - The session and its resources are no longer running.</p> <p> <code>DEGRADED</code> - The session has no healthy coordinators.</p> <p> <code>FAILED</code> - Due to a failure, the session and its resources are no longer running.</p>',
        }),
      ]),
    ),
    StateChangeReason: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({
          description:
            'The reason for the session state change (for example, canceled because the session was terminated).',
        }),
      ]),
    ),
  },
  { ref: 'SessionStatus', description: 'Contains information about the status of a session.' },
)

export type SessionStatus = Static<typeof SessionStatusSchema>

export const SessionStatisticsSchema = Type.Object(
  {
    DpuExecutionInMillis: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description: 'The data processing unit execution time for a session in milliseconds.',
        }),
      ]),
    ),
  },
  { ref: 'SessionStatistics', description: 'Contains statistics for a session.' },
)

export type SessionStatistics = Static<typeof SessionStatisticsSchema>

export const GetSessionResponseSchema = Type.Object(
  {
    SessionId: Type.Optional(
      Type.Intersect([SessionIdSchema, Type.Any({ description: 'The session ID.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'The session description.' }),
      ]),
    ),
    WorkGroup: Type.Optional(
      Type.Intersect([
        WorkGroupNameSchema,
        Type.Any({ description: 'The workgroup to which the session belongs.' }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description:
            'The engine version used by the session (for example, <code>PySpark engine version 3</code>). You can get a list of engine versions by calling <a>ListEngineVersions</a>.',
        }),
      ]),
    ),
    EngineConfiguration: Type.Optional(
      Type.Intersect([
        EngineConfigurationSchema,
        Type.Any({ description: 'Contains engine configuration information like DPU usage.' }),
      ]),
    ),
    NotebookVersion: Type.Optional(
      Type.Intersect([NameStringSchema, Type.Any({ description: 'The notebook version.' })]),
    ),
    SessionConfiguration: Type.Optional(
      Type.Intersect([
        SessionConfigurationSchema,
        Type.Any({
          description: 'Contains the workgroup configuration information used by the session.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        SessionStatusSchema,
        Type.Any({ description: 'Contains information about the status of the session.' }),
      ]),
    ),
    Statistics: Type.Optional(
      Type.Intersect([
        SessionStatisticsSchema,
        Type.Any({ description: 'Contains the DPU execution time.' }),
      ]),
    ),
  },
  { ref: 'GetSessionResponse' },
)

export type GetSessionResponse = Static<typeof GetSessionResponseSchema>

export const GetSessionRequestSchema = Type.Object(
  { SessionId: Type.Intersect([SessionIdSchema, Type.Any({ description: 'The session ID.' })]) },
  { ref: 'GetSessionRequest' },
)

export type GetSessionRequest = Static<typeof GetSessionRequestSchema>

export const GetSessionStatusResponseSchema = Type.Object(
  {
    SessionId: Type.Optional(
      Type.Intersect([SessionIdSchema, Type.Any({ description: 'The session ID.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        SessionStatusSchema,
        Type.Any({ description: 'Contains information about the status of the session.' }),
      ]),
    ),
  },
  { ref: 'GetSessionStatusResponse' },
)

export type GetSessionStatusResponse = Static<typeof GetSessionStatusResponseSchema>

export const GetSessionStatusRequestSchema = Type.Object(
  { SessionId: Type.Intersect([SessionIdSchema, Type.Any({ description: 'The session ID.' })]) },
  { ref: 'GetSessionStatusRequest' },
)

export type GetSessionStatusRequest = Static<typeof GetSessionStatusRequestSchema>

export const TableTypeStringSchema = Type.String({ ref: 'TableTypeString', maxLength: 255 })

export type TableTypeString = Static<typeof TableTypeStringSchema>

export const TypeStringSchema = Type.String({ ref: 'TypeString', minLength: 0, maxLength: 4096 })

export type TypeString = Static<typeof TypeStringSchema>

export const CommentStringSchema = Type.String({
  ref: 'CommentString',
  minLength: 0,
  maxLength: 255,
})

export type CommentString = Static<typeof CommentStringSchema>

export const ColumnSchema = Type.Object(
  {
    Name: Type.Intersect([NameStringSchema, Type.Any({ description: 'The name of the column.' })]),
    Type: Type.Optional(
      Type.Intersect([TypeStringSchema, Type.Any({ description: 'The data type of the column.' })]),
    ),
    Comment: Type.Optional(
      Type.Intersect([
        CommentStringSchema,
        Type.Any({ description: 'Optional information about the column.' }),
      ]),
    ),
  },
  { ref: 'Column', description: 'Contains metadata for a column in a table.' },
)

export type Column = Static<typeof ColumnSchema>

export const ColumnListSchema = Type.Array(ColumnSchema, { ref: 'ColumnList' })

export type ColumnList = Static<typeof ColumnListSchema>

export const TableMetadataSchema = Type.Object(
  {
    Name: Type.Intersect([NameStringSchema, Type.Any({ description: 'The name of the table.' })]),
    CreateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that the table was created.' }),
      ]),
    ),
    LastAccessTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The last time the table was accessed.' }),
      ]),
    ),
    TableType: Type.Optional(
      Type.Intersect([
        TableTypeStringSchema,
        Type.Any({
          description:
            'The type of table. In Athena, only <code>EXTERNAL_TABLE</code> is supported.',
        }),
      ]),
    ),
    Columns: Type.Optional(
      Type.Intersect([
        ColumnListSchema,
        Type.Any({ description: 'A list of the columns in the table.' }),
      ]),
    ),
    PartitionKeys: Type.Optional(
      Type.Intersect([
        ColumnListSchema,
        Type.Any({ description: 'A list of the partition keys in the table.' }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersMapSchema,
        Type.Any({ description: 'A set of custom key/value pairs for table properties.' }),
      ]),
    ),
  },
  { ref: 'TableMetadata', description: 'Contains metadata for a table.' },
)

export type TableMetadata = Static<typeof TableMetadataSchema>

export const GetTableMetadataOutputSchema = Type.Object(
  {
    TableMetadata: Type.Optional(
      Type.Intersect([
        TableMetadataSchema,
        Type.Any({ description: 'An object that contains table metadata.' }),
      ]),
    ),
  },
  { ref: 'GetTableMetadataOutput' },
)

export type GetTableMetadataOutput = Static<typeof GetTableMetadataOutputSchema>

export const GetTableMetadataInputSchema = Type.Object(
  {
    CatalogName: Type.Intersect([
      CatalogNameStringSchema,
      Type.Any({
        description:
          'The name of the data catalog that contains the database and table metadata to return.',
      }),
    ]),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description: 'The name of the database that contains the table metadata to return.',
      }),
    ]),
    TableName: Type.Intersect([
      NameStringSchema,
      Type.Any({ description: 'The name of the table for which metadata is returned.' }),
    ]),
  },
  { ref: 'GetTableMetadataInput' },
)

export type GetTableMetadataInput = Static<typeof GetTableMetadataInputSchema>

export const WorkGroupStateSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  { ref: 'WorkGroupState' },
)

export type WorkGroupState = Static<typeof WorkGroupStateSchema>

export const WorkGroupSchema = Type.Object(
  {
    Name: Type.Intersect([WorkGroupNameSchema, Type.Any({ description: 'The workgroup name.' })]),
    State: Type.Optional(
      Type.Intersect([
        WorkGroupStateSchema,
        Type.Any({ description: 'The state of the workgroup: ENABLED or DISABLED.' }),
      ]),
    ),
    Configuration: Type.Optional(
      Type.Intersect([
        WorkGroupConfigurationSchema,
        Type.Any({
          description:
            'The configuration of the workgroup, which includes the location in Amazon S3 where query and calculation results are stored, the encryption configuration, if any, used for query and calculation results; whether the Amazon CloudWatch Metrics are enabled for the workgroup; whether workgroup settings override client-side settings; and the data usage limits for the amount of data scanned per query or per workgroup. The workgroup settings override is specified in <code>EnforceWorkGroupConfiguration</code> (true/false) in the <code>WorkGroupConfiguration</code>. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a>.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        WorkGroupDescriptionStringSchema,
        Type.Any({ description: 'The workgroup description.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time the workgroup was created.' }),
      ]),
    ),
  },
  {
    ref: 'WorkGroup',
    description:
      'A workgroup, which contains a name, description, creation time, state, and other configuration, listed under <a>WorkGroup$Configuration</a>. Each workgroup enables you to isolate queries for you or your group of users from other queries in the same account, to configure the query results location and the encryption configuration (known as workgroup settings), to enable sending query metrics to Amazon CloudWatch, and to establish per-query data usage control limits for all queries in a workgroup. The workgroup settings override is specified in <code>EnforceWorkGroupConfiguration</code> (true/false) in the <code>WorkGroupConfiguration</code>. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a>.',
  },
)

export type WorkGroup = Static<typeof WorkGroupSchema>

export const GetWorkGroupOutputSchema = Type.Object(
  {
    WorkGroup: Type.Optional(
      Type.Intersect([
        WorkGroupSchema,
        Type.Any({ description: 'Information about the workgroup.' }),
      ]),
    ),
  },
  { ref: 'GetWorkGroupOutput' },
)

export type GetWorkGroupOutput = Static<typeof GetWorkGroupOutputSchema>

export const GetWorkGroupInputSchema = Type.Object(
  {
    WorkGroup: Type.Intersect([
      WorkGroupNameSchema,
      Type.Any({ description: 'The name of the workgroup.' }),
    ]),
  },
  { ref: 'GetWorkGroupInput' },
)

export type GetWorkGroupInput = Static<typeof GetWorkGroupInputSchema>

export const ImportNotebookOutputSchema = Type.Object(
  {
    NotebookId: Type.Optional(
      Type.Intersect([
        NotebookIdSchema,
        Type.Any({ description: 'The ID assigned to the imported notebook.' }),
      ]),
    ),
  },
  { ref: 'ImportNotebookOutput' },
)

export type ImportNotebookOutput = Static<typeof ImportNotebookOutputSchema>

export const ImportNotebookInputSchema = Type.Object(
  {
    WorkGroup: Type.Intersect([
      WorkGroupNameSchema,
      Type.Any({
        description: 'The name of the Spark enabled workgroup to import the notebook to.',
      }),
    ]),
    Name: Type.Intersect([
      NotebookNameSchema,
      Type.Any({ description: 'The name of the notebook to import.' }),
    ]),
    Payload: Type.Intersect([
      PayloadSchema,
      Type.Any({ description: 'The notebook content to be imported.' }),
    ]),
    Type: Type.Intersect([
      NotebookTypeSchema,
      Type.Any({
        description:
          'The notebook content type. Currently, the only valid type is <code>IPYNB</code>.',
      }),
    ]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            '<p>A unique case-sensitive string used to ensure the request to import the notebook is idempotent (executes only once).</p> <important> <p>This token is listed as not required because Amazon Web Services SDKs (for example the Amazon Web Services SDK for Java) auto-generate the token for you. If you are not using the Amazon Web Services SDK or the Amazon Web Services CLI, you must provide this token or the action will fail.</p> </important>',
        }),
      ]),
    ),
  },
  { ref: 'ImportNotebookInput' },
)

export type ImportNotebookInput = Static<typeof ImportNotebookInputSchema>

export const SupportedDPUSizeListSchema = Type.Array(IntegerSchema, { ref: 'SupportedDPUSizeList' })

export type SupportedDPUSizeList = Static<typeof SupportedDPUSizeListSchema>

export const ApplicationDPUSizesSchema = Type.Object(
  {
    ApplicationRuntimeId: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description:
            'The name of the supported application runtime (for example, <code>Athena notebook version 1</code>).',
        }),
      ]),
    ),
    SupportedDPUSizes: Type.Optional(
      Type.Intersect([
        SupportedDPUSizeListSchema,
        Type.Any({
          description: 'A list of the supported DPU sizes that the application runtime supports.',
        }),
      ]),
    ),
  },
  {
    ref: 'ApplicationDPUSizes',
    description: 'Contains the application runtime IDs and their supported DPU sizes.',
  },
)

export type ApplicationDPUSizes = Static<typeof ApplicationDPUSizesSchema>

export const ApplicationDPUSizesListSchema = Type.Array(ApplicationDPUSizesSchema, {
  ref: 'ApplicationDPUSizesList',
})

export type ApplicationDPUSizesList = Static<typeof ApplicationDPUSizesListSchema>

export const ListApplicationDPUSizesOutputSchema = Type.Object(
  {
    ApplicationDPUSizes: Type.Optional(
      Type.Intersect([
        ApplicationDPUSizesListSchema,
        Type.Any({
          description: 'A list of the supported DPU sizes that the application runtime supports.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
      ]),
    ),
  },
  { ref: 'ListApplicationDPUSizesOutput' },
)

export type ListApplicationDPUSizesOutput = Static<typeof ListApplicationDPUSizesOutputSchema>

export const MaxApplicationDPUSizesCountSchema = Type.Integer({
  ref: 'MaxApplicationDPUSizesCount',
  minimum: 1,
  maximum: 100,
})

export type MaxApplicationDPUSizesCount = Static<typeof MaxApplicationDPUSizesCountSchema>

export const ListApplicationDPUSizesInputSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxApplicationDPUSizesCountSchema,
        Type.Any({ description: 'Specifies the maximum number of results to return.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated.',
        }),
      ]),
    ),
  },
  { ref: 'ListApplicationDPUSizesInput' },
)

export type ListApplicationDPUSizesInput = Static<typeof ListApplicationDPUSizesInputSchema>

export const SessionManagerTokenSchema = Type.String({
  ref: 'SessionManagerToken',
  maxLength: 2048,
})

export type SessionManagerToken = Static<typeof SessionManagerTokenSchema>

export const CalculationSummarySchema = Type.Object(
  {
    CalculationExecutionId: Type.Optional(
      Type.Intersect([
        CalculationExecutionIdSchema,
        Type.Any({ description: 'The calculation execution UUID.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'A description of the calculation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        CalculationStatusSchema,
        Type.Any({ description: 'Contains information about the status of the calculation.' }),
      ]),
    ),
  },
  { ref: 'CalculationSummary', description: 'Summary information for a notebook calculation.' },
)

export type CalculationSummary = Static<typeof CalculationSummarySchema>

export const CalculationsListSchema = Type.Array(CalculationSummarySchema, {
  ref: 'CalculationsList',
  minItems: 0,
  maxItems: 100,
})

export type CalculationsList = Static<typeof CalculationsListSchema>

export const ListCalculationExecutionsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        SessionManagerTokenSchema,
        Type.Any({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
      ]),
    ),
    Calculations: Type.Optional(
      Type.Intersect([
        CalculationsListSchema,
        Type.Any({ description: 'A list of <a>CalculationSummary</a> objects.' }),
      ]),
    ),
  },
  { ref: 'ListCalculationExecutionsResponse' },
)

export type ListCalculationExecutionsResponse = Static<
  typeof ListCalculationExecutionsResponseSchema
>

export const MaxCalculationsCountSchema = Type.Integer({
  ref: 'MaxCalculationsCount',
  minimum: 1,
  maximum: 100,
})

export type MaxCalculationsCount = Static<typeof MaxCalculationsCountSchema>

export const ListCalculationExecutionsRequestSchema = Type.Object(
  {
    SessionId: Type.Intersect([SessionIdSchema, Type.Any({ description: 'The session ID.' })]),
    StateFilter: Type.Optional(
      Type.Intersect([
        CalculationExecutionStateSchema,
        Type.Any({
          description:
            '<p>A filter for a specific calculation execution state. A description of each state follows.</p> <p> <code>CREATING</code> - The calculation is in the process of being created.</p> <p> <code>CREATED</code> - The calculation has been created and is ready to run.</p> <p> <code>QUEUED</code> - The calculation has been queued for processing.</p> <p> <code>RUNNING</code> - The calculation is running.</p> <p> <code>CANCELING</code> - A request to cancel the calculation has been received and the system is working to stop it.</p> <p> <code>CANCELED</code> - The calculation is no longer running as the result of a cancel request.</p> <p> <code>COMPLETED</code> - The calculation has completed without error.</p> <p> <code>FAILED</code> - The calculation failed and is no longer running.</p>',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxCalculationsCountSchema,
        Type.Any({ description: 'The maximum number of calculation executions to return.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        SessionManagerTokenSchema,
        Type.Any({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
      ]),
    ),
  },
  { ref: 'ListCalculationExecutionsRequest' },
)

export type ListCalculationExecutionsRequest = Static<typeof ListCalculationExecutionsRequestSchema>

export const CapacityReservationsListSchema = Type.Array(CapacityReservationSchema, {
  ref: 'CapacityReservationsList',
})

export type CapacityReservationsList = Static<typeof CapacityReservationsListSchema>

export const ListCapacityReservationsOutputSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the NextToken from the response object of the previous page call.',
        }),
      ]),
    ),
    CapacityReservations: Type.Intersect([
      CapacityReservationsListSchema,
      Type.Any({ description: 'The capacity reservations for the current account.' }),
    ]),
  },
  { ref: 'ListCapacityReservationsOutput' },
)

export type ListCapacityReservationsOutput = Static<typeof ListCapacityReservationsOutputSchema>

export const MaxCapacityReservationsCountSchema = Type.Integer({
  ref: 'MaxCapacityReservationsCount',
  minimum: 1,
  maximum: 50,
})

export type MaxCapacityReservationsCount = Static<typeof MaxCapacityReservationsCountSchema>

export const ListCapacityReservationsInputSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxCapacityReservationsCountSchema,
        Type.Any({ description: 'Specifies the maximum number of results to return.' }),
      ]),
    ),
  },
  { ref: 'ListCapacityReservationsInput' },
)

export type ListCapacityReservationsInput = Static<typeof ListCapacityReservationsInputSchema>

export const DataCatalogSummarySchema = Type.Object(
  {
    CatalogName: Type.Optional(
      Type.Intersect([
        CatalogNameStringSchema,
        Type.Any({
          description:
            'The name of the data catalog. The catalog name is unique for the Amazon Web Services account and can use a maximum of 127 alphanumeric, underscore, at sign, or hyphen characters. The remainder of the length constraint of 256 is reserved for use by Athena.',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([DataCatalogTypeSchema, Type.Any({ description: 'The data catalog type.' })]),
    ),
  },
  {
    ref: 'DataCatalogSummary',
    description: 'The summary information for the data catalog, which includes its name and type.',
  },
)

export type DataCatalogSummary = Static<typeof DataCatalogSummarySchema>

export const DataCatalogSummaryListSchema = Type.Array(DataCatalogSummarySchema, {
  ref: 'DataCatalogSummaryList',
})

export type DataCatalogSummaryList = Static<typeof DataCatalogSummaryListSchema>

export const ListDataCatalogsOutputSchema = Type.Object(
  {
    DataCatalogsSummary: Type.Optional(
      Type.Intersect([
        DataCatalogSummaryListSchema,
        Type.Any({ description: 'A summary list of data catalogs.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the NextToken from the response object of the previous page call.',
        }),
      ]),
    ),
  },
  { ref: 'ListDataCatalogsOutput' },
)

export type ListDataCatalogsOutput = Static<typeof ListDataCatalogsOutputSchema>

export const MaxDataCatalogsCountSchema = Type.Integer({
  ref: 'MaxDataCatalogsCount',
  minimum: 2,
  maximum: 50,
})

export type MaxDataCatalogsCount = Static<typeof MaxDataCatalogsCountSchema>

export const ListDataCatalogsInputSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the NextToken from the response object of the previous page call.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxDataCatalogsCountSchema,
        Type.Any({ description: 'Specifies the maximum number of data catalogs to return.' }),
      ]),
    ),
  },
  { ref: 'ListDataCatalogsInput' },
)

export type ListDataCatalogsInput = Static<typeof ListDataCatalogsInputSchema>

export const DatabaseListSchema = Type.Array(DatabaseSchema, { ref: 'DatabaseList' })

export type DatabaseList = Static<typeof DatabaseListSchema>

export const ListDatabasesOutputSchema = Type.Object(
  {
    DatabaseList: Type.Optional(
      Type.Intersect([
        DatabaseListSchema,
        Type.Any({ description: 'A list of databases from a data catalog.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the NextToken from the response object of the previous page call.',
        }),
      ]),
    ),
  },
  { ref: 'ListDatabasesOutput' },
)

export type ListDatabasesOutput = Static<typeof ListDatabasesOutputSchema>

export const MaxDatabasesCountSchema = Type.Integer({
  ref: 'MaxDatabasesCount',
  minimum: 1,
  maximum: 50,
})

export type MaxDatabasesCount = Static<typeof MaxDatabasesCountSchema>

export const ListDatabasesInputSchema = Type.Object(
  {
    CatalogName: Type.Intersect([
      CatalogNameStringSchema,
      Type.Any({
        description: 'The name of the data catalog that contains the databases to return.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxDatabasesCountSchema,
        Type.Any({ description: 'Specifies the maximum number of results to return.' }),
      ]),
    ),
  },
  { ref: 'ListDatabasesInput' },
)

export type ListDatabasesInput = Static<typeof ListDatabasesInputSchema>

export const EngineVersionsListSchema = Type.Array(EngineVersionSchema, {
  ref: 'EngineVersionsList',
  minItems: 0,
  maxItems: 10,
})

export type EngineVersionsList = Static<typeof EngineVersionsListSchema>

export const ListEngineVersionsOutputSchema = Type.Object(
  {
    EngineVersions: Type.Optional(
      Type.Intersect([
        EngineVersionsListSchema,
        Type.Any({ description: 'A list of engine versions that are available to choose from.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
      ]),
    ),
  },
  { ref: 'ListEngineVersionsOutput' },
)

export type ListEngineVersionsOutput = Static<typeof ListEngineVersionsOutputSchema>

export const MaxEngineVersionsCountSchema = Type.Integer({
  ref: 'MaxEngineVersionsCount',
  minimum: 1,
  maximum: 10,
})

export type MaxEngineVersionsCount = Static<typeof MaxEngineVersionsCountSchema>

export const ListEngineVersionsInputSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxEngineVersionsCountSchema,
        Type.Any({
          description: 'The maximum number of engine versions to return in this request.',
        }),
      ]),
    ),
  },
  { ref: 'ListEngineVersionsInput' },
)

export type ListEngineVersionsInput = Static<typeof ListEngineVersionsInputSchema>

export const ExecutorIdSchema = Type.String({ ref: 'ExecutorId', pattern: '.*', maxLength: 100000 })

export type ExecutorId = Static<typeof ExecutorIdSchema>

export const ExecutorTypeSchema = Type.Union(
  [Type.Literal('COORDINATOR'), Type.Literal('GATEWAY'), Type.Literal('WORKER')],
  { ref: 'ExecutorType' },
)

export type ExecutorType = Static<typeof ExecutorTypeSchema>

export const ExecutorStateSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('CREATED'),
    Type.Literal('REGISTERED'),
    Type.Literal('TERMINATING'),
    Type.Literal('TERMINATED'),
    Type.Literal('FAILED'),
  ],
  { ref: 'ExecutorState' },
)

export type ExecutorState = Static<typeof ExecutorStateSchema>

export const ExecutorsSummarySchema = Type.Object(
  {
    ExecutorId: Type.Intersect([
      ExecutorIdSchema,
      Type.Any({ description: 'The UUID of the executor.' }),
    ]),
    ExecutorType: Type.Optional(
      Type.Intersect([
        ExecutorTypeSchema,
        Type.Any({
          description:
            'The type of executor used for the application (<code>COORDINATOR</code>, <code>GATEWAY</code>, or <code>WORKER</code>).',
        }),
      ]),
    ),
    StartDateTime: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The date and time that the executor started.' }),
      ]),
    ),
    TerminationDateTime: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The date and time that the executor was terminated.' }),
      ]),
    ),
    ExecutorState: Type.Optional(
      Type.Intersect([
        ExecutorStateSchema,
        Type.Any({
          description:
            '<p>The processing state of the executor. A description of each state follows.</p> <p> <code>CREATING</code> - The executor is being started, including acquiring resources.</p> <p> <code>CREATED</code> - The executor has been started.</p> <p> <code>REGISTERED</code> - The executor has been registered.</p> <p> <code>TERMINATING</code> - The executor is in the process of shutting down.</p> <p> <code>TERMINATED</code> - The executor is no longer running.</p> <p> <code>FAILED</code> - Due to a failure, the executor is no longer running.</p>',
        }),
      ]),
    ),
    ExecutorSize: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The smallest unit of compute that a session can request from Athena. Size is measured in data processing unit (DPU) values, a relative measure of processing power.',
        }),
      ]),
    ),
  },
  { ref: 'ExecutorsSummary', description: 'Contains summary information about an executor.' },
)

export type ExecutorsSummary = Static<typeof ExecutorsSummarySchema>

export const ExecutorsSummaryListSchema = Type.Array(ExecutorsSummarySchema, {
  ref: 'ExecutorsSummaryList',
})

export type ExecutorsSummaryList = Static<typeof ExecutorsSummaryListSchema>

export const ListExecutorsResponseSchema = Type.Object(
  {
    SessionId: Type.Intersect([SessionIdSchema, Type.Any({ description: 'The session ID.' })]),
    NextToken: Type.Optional(
      Type.Intersect([
        SessionManagerTokenSchema,
        Type.Any({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
      ]),
    ),
    ExecutorsSummary: Type.Optional(
      Type.Intersect([
        ExecutorsSummaryListSchema,
        Type.Any({ description: 'Contains summary information about the executor.' }),
      ]),
    ),
  },
  { ref: 'ListExecutorsResponse' },
)

export type ListExecutorsResponse = Static<typeof ListExecutorsResponseSchema>

export const MaxListExecutorsCountSchema = Type.Integer({
  ref: 'MaxListExecutorsCount',
  minimum: 1,
  maximum: 100,
})

export type MaxListExecutorsCount = Static<typeof MaxListExecutorsCountSchema>

export const ListExecutorsRequestSchema = Type.Object(
  {
    SessionId: Type.Intersect([SessionIdSchema, Type.Any({ description: 'The session ID.' })]),
    ExecutorStateFilter: Type.Optional(
      Type.Intersect([
        ExecutorStateSchema,
        Type.Any({
          description:
            '<p>A filter for a specific executor state. A description of each state follows.</p> <p> <code>CREATING</code> - The executor is being started, including acquiring resources.</p> <p> <code>CREATED</code> - The executor has been started.</p> <p> <code>REGISTERED</code> - The executor has been registered.</p> <p> <code>TERMINATING</code> - The executor is in the process of shutting down.</p> <p> <code>TERMINATED</code> - The executor is no longer running.</p> <p> <code>FAILED</code> - Due to a failure, the executor is no longer running.</p>',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxListExecutorsCountSchema,
        Type.Any({ description: 'The maximum number of executors to return.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        SessionManagerTokenSchema,
        Type.Any({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
      ]),
    ),
  },
  { ref: 'ListExecutorsRequest' },
)

export type ListExecutorsRequest = Static<typeof ListExecutorsRequestSchema>

export const ListNamedQueriesOutputSchema = Type.Object(
  {
    NamedQueryIds: Type.Optional(
      Type.Intersect([
        NamedQueryIdListSchema,
        Type.Any({ description: 'The list of unique query IDs.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
      ]),
    ),
  },
  { ref: 'ListNamedQueriesOutput' },
)

export type ListNamedQueriesOutput = Static<typeof ListNamedQueriesOutputSchema>

export const MaxNamedQueriesCountSchema = Type.Integer({
  ref: 'MaxNamedQueriesCount',
  minimum: 0,
  maximum: 50,
})

export type MaxNamedQueriesCount = Static<typeof MaxNamedQueriesCountSchema>

export const ListNamedQueriesInputSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxNamedQueriesCountSchema,
        Type.Any({ description: 'The maximum number of queries to return in this request.' }),
      ]),
    ),
    WorkGroup: Type.Optional(
      Type.Intersect([
        WorkGroupNameSchema,
        Type.Any({
          description:
            'The name of the workgroup from which the named queries are being returned. If a workgroup is not specified, the saved queries for the primary workgroup are returned.',
        }),
      ]),
    ),
  },
  { ref: 'ListNamedQueriesInput' },
)

export type ListNamedQueriesInput = Static<typeof ListNamedQueriesInputSchema>

export const NotebookMetadataArraySchema = Type.Array(NotebookMetadataSchema, {
  ref: 'NotebookMetadataArray',
})

export type NotebookMetadataArray = Static<typeof NotebookMetadataArraySchema>

export const ListNotebookMetadataOutputSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
      ]),
    ),
    NotebookMetadataList: Type.Optional(
      Type.Intersect([
        NotebookMetadataArraySchema,
        Type.Any({ description: 'The list of notebook metadata for the specified workgroup.' }),
      ]),
    ),
  },
  { ref: 'ListNotebookMetadataOutput' },
)

export type ListNotebookMetadataOutput = Static<typeof ListNotebookMetadataOutputSchema>

export const FilterDefinitionSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NotebookNameSchema,
        Type.Any({ description: 'The name of the notebook to search for.' }),
      ]),
    ),
  },
  { ref: 'FilterDefinition', description: 'A string for searching notebook names.' },
)

export type FilterDefinition = Static<typeof FilterDefinitionSchema>

export const MaxNotebooksCountSchema = Type.Integer({
  ref: 'MaxNotebooksCount',
  minimum: 1,
  maximum: 50,
})

export type MaxNotebooksCount = Static<typeof MaxNotebooksCountSchema>

export const ListNotebookMetadataInputSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([FilterDefinitionSchema, Type.Any({ description: 'Search filter string.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxNotebooksCountSchema,
        Type.Any({ description: 'Specifies the maximum number of results to return.' }),
      ]),
    ),
    WorkGroup: Type.Intersect([
      WorkGroupNameSchema,
      Type.Any({
        description: 'The name of the Spark enabled workgroup to retrieve notebook metadata for.',
      }),
    ]),
  },
  { ref: 'ListNotebookMetadataInput' },
)

export type ListNotebookMetadataInput = Static<typeof ListNotebookMetadataInputSchema>

export const NotebookSessionSummarySchema = Type.Object(
  {
    SessionId: Type.Optional(
      Type.Intersect([SessionIdSchema, Type.Any({ description: 'The notebook session ID.' })]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The time when the notebook session was created.' }),
      ]),
    ),
  },
  {
    ref: 'NotebookSessionSummary',
    description: 'Contains the notebook session ID and notebook session creation time.',
  },
)

export type NotebookSessionSummary = Static<typeof NotebookSessionSummarySchema>

export const NotebookSessionsListSchema = Type.Array(NotebookSessionSummarySchema, {
  ref: 'NotebookSessionsList',
  minItems: 0,
  maxItems: 10,
  description: 'A list of notebook sessions.',
})

export type NotebookSessionsList = Static<typeof NotebookSessionsListSchema>

export const ListNotebookSessionsResponseSchema = Type.Object(
  {
    NotebookSessionsList: Type.Intersect([
      NotebookSessionsListSchema,
      Type.Any({ description: 'A list of the sessions belonging to the notebook.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
      ]),
    ),
  },
  { ref: 'ListNotebookSessionsResponse' },
)

export type ListNotebookSessionsResponse = Static<typeof ListNotebookSessionsResponseSchema>

export const MaxSessionsCountSchema = Type.Integer({
  ref: 'MaxSessionsCount',
  minimum: 1,
  maximum: 100,
})

export type MaxSessionsCount = Static<typeof MaxSessionsCountSchema>

export const ListNotebookSessionsRequestSchema = Type.Object(
  {
    NotebookId: Type.Intersect([
      NotebookIdSchema,
      Type.Any({ description: 'The ID of the notebook to list sessions for.' }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxSessionsCountSchema,
        Type.Any({ description: 'The maximum number of notebook sessions to return.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
      ]),
    ),
  },
  { ref: 'ListNotebookSessionsRequest' },
)

export type ListNotebookSessionsRequest = Static<typeof ListNotebookSessionsRequestSchema>

export const PreparedStatementSummarySchema = Type.Object(
  {
    StatementName: Type.Optional(
      Type.Intersect([
        StatementNameSchema,
        Type.Any({ description: 'The name of the prepared statement.' }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The last modified time of the prepared statement.' }),
      ]),
    ),
  },
  {
    ref: 'PreparedStatementSummary',
    description: 'The name and last modified time of the prepared statement.',
  },
)

export type PreparedStatementSummary = Static<typeof PreparedStatementSummarySchema>

export const PreparedStatementsListSchema = Type.Array(PreparedStatementSummarySchema, {
  ref: 'PreparedStatementsList',
  minItems: 0,
  maxItems: 50,
})

export type PreparedStatementsList = Static<typeof PreparedStatementsListSchema>

export const ListPreparedStatementsOutputSchema = Type.Object(
  {
    PreparedStatements: Type.Optional(
      Type.Intersect([
        PreparedStatementsListSchema,
        Type.Any({ description: 'The list of prepared statements for the workgroup.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
      ]),
    ),
  },
  { ref: 'ListPreparedStatementsOutput' },
)

export type ListPreparedStatementsOutput = Static<typeof ListPreparedStatementsOutputSchema>

export const MaxPreparedStatementsCountSchema = Type.Integer({
  ref: 'MaxPreparedStatementsCount',
  minimum: 1,
  maximum: 50,
})

export type MaxPreparedStatementsCount = Static<typeof MaxPreparedStatementsCountSchema>

export const ListPreparedStatementsInputSchema = Type.Object(
  {
    WorkGroup: Type.Intersect([
      WorkGroupNameSchema,
      Type.Any({ description: 'The workgroup to list the prepared statements for.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxPreparedStatementsCountSchema,
        Type.Any({ description: 'The maximum number of results to return in this request.' }),
      ]),
    ),
  },
  { ref: 'ListPreparedStatementsInput' },
)

export type ListPreparedStatementsInput = Static<typeof ListPreparedStatementsInputSchema>

export const ListQueryExecutionsOutputSchema = Type.Object(
  {
    QueryExecutionIds: Type.Optional(
      Type.Intersect([
        QueryExecutionIdListSchema,
        Type.Any({ description: 'The unique IDs of each query execution as an array of strings.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description: 'A token to be used by the next request if this request is truncated.',
        }),
      ]),
    ),
  },
  { ref: 'ListQueryExecutionsOutput' },
)

export type ListQueryExecutionsOutput = Static<typeof ListQueryExecutionsOutputSchema>

export const MaxQueryExecutionsCountSchema = Type.Integer({
  ref: 'MaxQueryExecutionsCount',
  minimum: 0,
  maximum: 50,
})

export type MaxQueryExecutionsCount = Static<typeof MaxQueryExecutionsCountSchema>

export const ListQueryExecutionsInputSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxQueryExecutionsCountSchema,
        Type.Any({
          description: 'The maximum number of query executions to return in this request.',
        }),
      ]),
    ),
    WorkGroup: Type.Optional(
      Type.Intersect([
        WorkGroupNameSchema,
        Type.Any({
          description:
            'The name of the workgroup from which queries are being returned. If a workgroup is not specified, a list of available query execution IDs for the queries in the primary workgroup is returned.',
        }),
      ]),
    ),
  },
  { ref: 'ListQueryExecutionsInput' },
)

export type ListQueryExecutionsInput = Static<typeof ListQueryExecutionsInputSchema>

export const SessionSummarySchema = Type.Object(
  {
    SessionId: Type.Optional(
      Type.Intersect([SessionIdSchema, Type.Any({ description: 'The session ID.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'The session description.' }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        EngineVersionSchema,
        Type.Any({
          description:
            'The engine version used by the session (for example, <code>PySpark engine version 3</code>).',
        }),
      ]),
    ),
    NotebookVersion: Type.Optional(
      Type.Intersect([NameStringSchema, Type.Any({ description: 'The notebook version.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        SessionStatusSchema,
        Type.Any({ description: 'Contains information about the session status.' }),
      ]),
    ),
  },
  { ref: 'SessionSummary', description: 'Contains summary information about a session.' },
)

export type SessionSummary = Static<typeof SessionSummarySchema>

export const SessionsListSchema = Type.Array(SessionSummarySchema, {
  ref: 'SessionsList',
  minItems: 0,
  maxItems: 100,
})

export type SessionsList = Static<typeof SessionsListSchema>

export const ListSessionsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        SessionManagerTokenSchema,
        Type.Any({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
      ]),
    ),
    Sessions: Type.Optional(
      Type.Intersect([SessionsListSchema, Type.Any({ description: 'A list of sessions.' })]),
    ),
  },
  { ref: 'ListSessionsResponse' },
)

export type ListSessionsResponse = Static<typeof ListSessionsResponseSchema>

export const ListSessionsRequestSchema = Type.Object(
  {
    WorkGroup: Type.Intersect([
      WorkGroupNameSchema,
      Type.Any({ description: 'The workgroup to which the session belongs.' }),
    ]),
    StateFilter: Type.Optional(
      Type.Intersect([
        SessionStateSchema,
        Type.Any({
          description:
            '<p>A filter for a specific session state. A description of each state follows.</p> <p> <code>CREATING</code> - The session is being started, including acquiring resources.</p> <p> <code>CREATED</code> - The session has been started.</p> <p> <code>IDLE</code> - The session is able to accept a calculation.</p> <p> <code>BUSY</code> - The session is processing another task and is unable to accept a calculation.</p> <p> <code>TERMINATING</code> - The session is in the process of shutting down.</p> <p> <code>TERMINATED</code> - The session and its resources are no longer running.</p> <p> <code>DEGRADED</code> - The session has no healthy coordinators.</p> <p> <code>FAILED</code> - Due to a failure, the session and its resources are no longer running.</p>',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxSessionsCountSchema,
        Type.Any({ description: 'The maximum number of sessions to return.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        SessionManagerTokenSchema,
        Type.Any({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
      ]),
    ),
  },
  { ref: 'ListSessionsRequest' },
)

export type ListSessionsRequest = Static<typeof ListSessionsRequestSchema>

export const TableMetadataListSchema = Type.Array(TableMetadataSchema, { ref: 'TableMetadataList' })

export type TableMetadataList = Static<typeof TableMetadataListSchema>

export const ListTableMetadataOutputSchema = Type.Object(
  {
    TableMetadataList: Type.Optional(
      Type.Intersect([
        TableMetadataListSchema,
        Type.Any({ description: 'A list of table metadata.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the NextToken from the response object of the previous page call.',
        }),
      ]),
    ),
  },
  { ref: 'ListTableMetadataOutput' },
)

export type ListTableMetadataOutput = Static<typeof ListTableMetadataOutputSchema>

export const ExpressionStringSchema = Type.String({
  ref: 'ExpressionString',
  minLength: 0,
  maxLength: 256,
})

export type ExpressionString = Static<typeof ExpressionStringSchema>

export const MaxTableMetadataCountSchema = Type.Integer({
  ref: 'MaxTableMetadataCount',
  minimum: 1,
  maximum: 50,
})

export type MaxTableMetadataCount = Static<typeof MaxTableMetadataCountSchema>

export const ListTableMetadataInputSchema = Type.Object(
  {
    CatalogName: Type.Intersect([
      CatalogNameStringSchema,
      Type.Any({
        description: 'The name of the data catalog for which table metadata should be returned.',
      }),
    ]),
    DatabaseName: Type.Intersect([
      NameStringSchema,
      Type.Any({
        description: 'The name of the database for which table metadata should be returned.',
      }),
    ]),
    Expression: Type.Optional(
      Type.Intersect([
        ExpressionStringSchema,
        Type.Any({
          description:
            'A regex filter that pattern-matches table names. If no expression is supplied, metadata for all tables are listed.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the NextToken from the response object of the previous page call.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxTableMetadataCountSchema,
        Type.Any({ description: 'Specifies the maximum number of results to return.' }),
      ]),
    ),
  },
  { ref: 'ListTableMetadataInput' },
)

export type ListTableMetadataInput = Static<typeof ListTableMetadataInputSchema>

export const ListTagsForResourceOutputSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The list of tags associated with the specified resource.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description: 'A token to be used by the next request if this request is truncated.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceOutput' },
)

export type ListTagsForResourceOutput = Static<typeof ListTagsForResourceOutputSchema>

export const AmazonResourceNameSchema = Type.String({
  ref: 'AmazonResourceName',
  minLength: 1,
  maxLength: 1011,
})

export type AmazonResourceName = Static<typeof AmazonResourceNameSchema>

export const MaxTagsCountSchema = Type.Integer({ ref: 'MaxTagsCount', minimum: 75 })

export type MaxTagsCount = Static<typeof MaxTagsCountSchema>

export const ListTagsForResourceInputSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({ description: 'Lists the tags for the resource with the specified ARN.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no additional results for this request, where the request lists the tags for the resource with the specified ARN.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxTagsCountSchema,
        Type.Any({
          description:
            'The maximum number of results to be returned per request that lists the tags for the resource.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceInput' },
)

export type ListTagsForResourceInput = Static<typeof ListTagsForResourceInputSchema>

export const WorkGroupSummarySchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        WorkGroupNameSchema,
        Type.Any({ description: 'The name of the workgroup.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        WorkGroupStateSchema,
        Type.Any({ description: 'The state of the workgroup.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        WorkGroupDescriptionStringSchema,
        Type.Any({ description: 'The workgroup description.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The workgroup creation date and time.' }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        EngineVersionSchema,
        Type.Any({
          description:
            'The engine version setting for all queries on the workgroup. Queries on the <code>AmazonAthenaPreviewFunctionality</code> workgroup run on the preview engine regardless of this setting.',
        }),
      ]),
    ),
  },
  {
    ref: 'WorkGroupSummary',
    description:
      'The summary information for the workgroup, which includes its name, state, description, and the date and time it was created.',
  },
)

export type WorkGroupSummary = Static<typeof WorkGroupSummarySchema>

export const WorkGroupsListSchema = Type.Array(WorkGroupSummarySchema, {
  ref: 'WorkGroupsList',
  minItems: 0,
  maxItems: 50,
})

export type WorkGroupsList = Static<typeof WorkGroupsListSchema>

export const ListWorkGroupsOutputSchema = Type.Object(
  {
    WorkGroups: Type.Optional(
      Type.Intersect([
        WorkGroupsListSchema,
        Type.Any({
          description:
            'A list of <a>WorkGroupSummary</a> objects that include the names, descriptions, creation times, and states for each workgroup.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
      ]),
    ),
  },
  { ref: 'ListWorkGroupsOutput' },
)

export type ListWorkGroupsOutput = Static<typeof ListWorkGroupsOutputSchema>

export const MaxWorkGroupsCountSchema = Type.Integer({
  ref: 'MaxWorkGroupsCount',
  minimum: 1,
  maximum: 50,
})

export type MaxWorkGroupsCount = Static<typeof MaxWorkGroupsCountSchema>

export const ListWorkGroupsInputSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxWorkGroupsCountSchema,
        Type.Any({ description: 'The maximum number of workgroups to return in this request.' }),
      ]),
    ),
  },
  { ref: 'ListWorkGroupsInput' },
)

export type ListWorkGroupsInput = Static<typeof ListWorkGroupsInputSchema>

export const PutCapacityAssignmentConfigurationOutputSchema = Type.Object(
  {},
  { ref: 'PutCapacityAssignmentConfigurationOutput' },
)

export type PutCapacityAssignmentConfigurationOutput = Static<
  typeof PutCapacityAssignmentConfigurationOutputSchema
>

export const PutCapacityAssignmentConfigurationInputSchema = Type.Object(
  {
    CapacityReservationName: Type.Intersect([
      CapacityReservationNameSchema,
      Type.Any({
        description:
          'The name of the capacity reservation to put a capacity assignment configuration for.',
      }),
    ]),
    CapacityAssignments: Type.Intersect([
      CapacityAssignmentsListSchema,
      Type.Any({
        description: 'The list of assignments for the capacity assignment configuration.',
      }),
    ]),
  },
  { ref: 'PutCapacityAssignmentConfigurationInput' },
)

export type PutCapacityAssignmentConfigurationInput = Static<
  typeof PutCapacityAssignmentConfigurationInputSchema
>

export const StartCalculationExecutionResponseSchema = Type.Object(
  {
    CalculationExecutionId: Type.Optional(
      Type.Intersect([
        CalculationExecutionIdSchema,
        Type.Any({ description: 'The calculation execution UUID.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        CalculationExecutionStateSchema,
        Type.Any({
          description:
            '<p> <code>CREATING</code> - The calculation is in the process of being created.</p> <p> <code>CREATED</code> - The calculation has been created and is ready to run.</p> <p> <code>QUEUED</code> - The calculation has been queued for processing.</p> <p> <code>RUNNING</code> - The calculation is running.</p> <p> <code>CANCELING</code> - A request to cancel the calculation has been received and the system is working to stop it.</p> <p> <code>CANCELED</code> - The calculation is no longer running as the result of a cancel request.</p> <p> <code>COMPLETED</code> - The calculation has completed without error.</p> <p> <code>FAILED</code> - The calculation failed and is no longer running.</p>',
        }),
      ]),
    ),
  },
  { ref: 'StartCalculationExecutionResponse' },
)

export type StartCalculationExecutionResponse = Static<
  typeof StartCalculationExecutionResponseSchema
>

export const CalculationConfigurationSchema = Type.Object(
  {
    CodeBlock: Type.Optional(
      Type.Intersect([
        CodeBlockSchema,
        Type.Any({ description: 'A string that contains the code for the calculation.' }),
      ]),
    ),
  },
  {
    ref: 'CalculationConfiguration',
    description: 'Contains configuration information for the calculation.',
  },
)

export type CalculationConfiguration = Static<typeof CalculationConfigurationSchema>

export const StartCalculationExecutionRequestSchema = Type.Object(
  {
    SessionId: Type.Intersect([SessionIdSchema, Type.Any({ description: 'The session ID.' })]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'A description of the calculation.' }),
      ]),
    ),
    CalculationConfiguration: Type.Optional(
      Type.Intersect([
        CalculationConfigurationSchema,
        Type.Any({
          description:
            'Contains configuration information for the calculation.Kepler Post GA Tasks : https://sim.amazon.com/issues/ATHENA-39828',
          deprecated: true,
        }),
      ]),
    ),
    CodeBlock: Type.Optional(
      Type.Intersect([
        CodeBlockSchema,
        Type.Any({ description: 'A string that contains the code of the calculation.' }),
      ]),
    ),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        IdempotencyTokenSchema,
        Type.Any({
          description:
            '<p>A unique case-sensitive string used to ensure the request to create the calculation is idempotent (executes only once). If another <code>StartCalculationExecutionRequest</code> is received, the same response is returned and another calculation is not created. If a parameter has changed, an error is returned.</p> <important> <p>This token is listed as not required because Amazon Web Services SDKs (for example the Amazon Web Services SDK for Java) auto-generate the token for users. If you are not using the Amazon Web Services SDK or the Amazon Web Services CLI, you must provide this token or the action will fail.</p> </important>',
        }),
      ]),
    ),
  },
  { ref: 'StartCalculationExecutionRequest' },
)

export type StartCalculationExecutionRequest = Static<typeof StartCalculationExecutionRequestSchema>

export const StartQueryExecutionOutputSchema = Type.Object(
  {
    QueryExecutionId: Type.Optional(
      Type.Intersect([
        QueryExecutionIdSchema,
        Type.Any({
          description: 'The unique ID of the query that ran as a result of this request.',
        }),
      ]),
    ),
  },
  { ref: 'StartQueryExecutionOutput' },
)

export type StartQueryExecutionOutput = Static<typeof StartQueryExecutionOutputSchema>

export const StartQueryExecutionInputSchema = Type.Object(
  {
    QueryString: Type.Intersect([
      QueryStringSchema,
      Type.Any({ description: 'The SQL query statements to be executed.' }),
    ]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        IdempotencyTokenSchema,
        Type.Any({
          description:
            '<p>A unique case-sensitive string used to ensure the request to create the query is idempotent (executes only once). If another <code>StartQueryExecution</code> request is received, the same response is returned and another query is not created. If a parameter has changed, for example, the <code>QueryString</code>, an error is returned.</p> <important> <p>This token is listed as not required because Amazon Web Services SDKs (for example the Amazon Web Services SDK for Java) auto-generate the token for users. If you are not using the Amazon Web Services SDK or the Amazon Web Services CLI, you must provide this token or the action will fail.</p> </important>',
        }),
      ]),
    ),
    QueryExecutionContext: Type.Optional(
      Type.Intersect([
        QueryExecutionContextSchema,
        Type.Any({ description: 'The database within which the query executes.' }),
      ]),
    ),
    ResultConfiguration: Type.Optional(
      Type.Intersect([
        ResultConfigurationSchema,
        Type.Any({
          description:
            "Specifies information about where and how to save the results of the query execution. If the query runs in a workgroup, then workgroup's settings may override query settings. This affects the query results location. The workgroup settings override is specified in EnforceWorkGroupConfiguration (true/false) in the WorkGroupConfiguration. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a>.",
        }),
      ]),
    ),
    WorkGroup: Type.Optional(
      Type.Intersect([
        WorkGroupNameSchema,
        Type.Any({ description: 'The name of the workgroup in which the query is being started.' }),
      ]),
    ),
    ExecutionParameters: Type.Optional(
      Type.Intersect([
        ExecutionParametersSchema,
        Type.Any({
          description:
            'A list of values for the parameters in a query. The values are applied sequentially to the parameters in the query in the order in which the parameters occur.',
        }),
      ]),
    ),
    ResultReuseConfiguration: Type.Optional(
      Type.Intersect([
        ResultReuseConfigurationSchema,
        Type.Any({ description: 'Specifies the query result reuse behavior for the query.' }),
      ]),
    ),
  },
  { ref: 'StartQueryExecutionInput' },
)

export type StartQueryExecutionInput = Static<typeof StartQueryExecutionInputSchema>

export const StartSessionResponseSchema = Type.Object(
  {
    SessionId: Type.Optional(
      Type.Intersect([SessionIdSchema, Type.Any({ description: 'The session ID.' })]),
    ),
    State: Type.Optional(
      Type.Intersect([
        SessionStateSchema,
        Type.Any({
          description:
            '<p>The state of the session. A description of each state follows.</p> <p> <code>CREATING</code> - The session is being started, including acquiring resources.</p> <p> <code>CREATED</code> - The session has been started.</p> <p> <code>IDLE</code> - The session is able to accept a calculation.</p> <p> <code>BUSY</code> - The session is processing another task and is unable to accept a calculation.</p> <p> <code>TERMINATING</code> - The session is in the process of shutting down.</p> <p> <code>TERMINATED</code> - The session and its resources are no longer running.</p> <p> <code>DEGRADED</code> - The session has no healthy coordinators.</p> <p> <code>FAILED</code> - Due to a failure, the session and its resources are no longer running.</p>',
        }),
      ]),
    ),
  },
  { ref: 'StartSessionResponse' },
)

export type StartSessionResponse = Static<typeof StartSessionResponseSchema>

export const SessionIdleTimeoutInMinutesSchema = Type.Integer({
  ref: 'SessionIdleTimeoutInMinutes',
  minimum: 1,
  maximum: 480,
})

export type SessionIdleTimeoutInMinutes = Static<typeof SessionIdleTimeoutInMinutesSchema>

export const StartSessionRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'The session description.' }),
      ]),
    ),
    WorkGroup: Type.Intersect([
      WorkGroupNameSchema,
      Type.Any({ description: 'The workgroup to which the session belongs.' }),
    ]),
    EngineConfiguration: Type.Intersect([
      EngineConfigurationSchema,
      Type.Any({
        description:
          'Contains engine data processing unit (DPU) configuration settings and parameter mappings.',
      }),
    ]),
    NotebookVersion: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description:
            'The notebook version. This value is supplied automatically for notebook sessions in the Athena console and is not required for programmatic session access. The only valid notebook version is <code>Athena notebook version 1</code>. If you specify a value for <code>NotebookVersion</code>, you must also specify a value for <code>NotebookId</code>. See <a>EngineConfiguration$AdditionalConfigs</a>.',
        }),
      ]),
    ),
    SessionIdleTimeoutInMinutes: Type.Optional(
      Type.Intersect([
        SessionIdleTimeoutInMinutesSchema,
        Type.Any({ description: 'The idle timeout in minutes for the session.' }),
      ]),
    ),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        IdempotencyTokenSchema,
        Type.Any({
          description:
            '<p>A unique case-sensitive string used to ensure the request to create the session is idempotent (executes only once). If another <code>StartSessionRequest</code> is received, the same response is returned and another session is not created. If a parameter has changed, an error is returned.</p> <important> <p>This token is listed as not required because Amazon Web Services SDKs (for example the Amazon Web Services SDK for Java) auto-generate the token for users. If you are not using the Amazon Web Services SDK or the Amazon Web Services CLI, you must provide this token or the action will fail.</p> </important>',
        }),
      ]),
    ),
  },
  { ref: 'StartSessionRequest' },
)

export type StartSessionRequest = Static<typeof StartSessionRequestSchema>

export const SessionAlreadyExistsExceptionSchema = Type.Any({
  ref: 'SessionAlreadyExistsException',
})

export type SessionAlreadyExistsException = Static<typeof SessionAlreadyExistsExceptionSchema>

export const StopCalculationExecutionResponseSchema = Type.Object(
  {
    State: Type.Optional(
      Type.Intersect([
        CalculationExecutionStateSchema,
        Type.Any({
          description:
            '<p> <code>CREATING</code> - The calculation is in the process of being created.</p> <p> <code>CREATED</code> - The calculation has been created and is ready to run.</p> <p> <code>QUEUED</code> - The calculation has been queued for processing.</p> <p> <code>RUNNING</code> - The calculation is running.</p> <p> <code>CANCELING</code> - A request to cancel the calculation has been received and the system is working to stop it.</p> <p> <code>CANCELED</code> - The calculation is no longer running as the result of a cancel request.</p> <p> <code>COMPLETED</code> - The calculation has completed without error.</p> <p> <code>FAILED</code> - The calculation failed and is no longer running.</p>',
        }),
      ]),
    ),
  },
  { ref: 'StopCalculationExecutionResponse' },
)

export type StopCalculationExecutionResponse = Static<typeof StopCalculationExecutionResponseSchema>

export const StopCalculationExecutionRequestSchema = Type.Object(
  {
    CalculationExecutionId: Type.Intersect([
      CalculationExecutionIdSchema,
      Type.Any({ description: 'The calculation execution UUID.' }),
    ]),
  },
  { ref: 'StopCalculationExecutionRequest' },
)

export type StopCalculationExecutionRequest = Static<typeof StopCalculationExecutionRequestSchema>

export const StopQueryExecutionOutputSchema = Type.Object({}, { ref: 'StopQueryExecutionOutput' })

export type StopQueryExecutionOutput = Static<typeof StopQueryExecutionOutputSchema>

export const StopQueryExecutionInputSchema = Type.Object(
  {
    QueryExecutionId: Type.Intersect([
      QueryExecutionIdSchema,
      Type.Any({ description: 'The unique ID of the query execution to stop.' }),
    ]),
  },
  { ref: 'StopQueryExecutionInput' },
)

export type StopQueryExecutionInput = Static<typeof StopQueryExecutionInputSchema>

export const TagResourceOutputSchema = Type.Object({}, { ref: 'TagResourceOutput' })

export type TagResourceOutput = Static<typeof TagResourceOutputSchema>

export const TagResourceInputSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description: 'Specifies the ARN of the Athena resource to which tags are to be added.',
      }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({
        description:
          'A collection of one or more tags, separated by commas, to be added to an Athena resource.',
      }),
    ]),
  },
  { ref: 'TagResourceInput' },
)

export type TagResourceInput = Static<typeof TagResourceInputSchema>

export const TerminateSessionResponseSchema = Type.Object(
  {
    State: Type.Optional(
      Type.Intersect([
        SessionStateSchema,
        Type.Any({
          description:
            '<p>The state of the session. A description of each state follows.</p> <p> <code>CREATING</code> - The session is being started, including acquiring resources.</p> <p> <code>CREATED</code> - The session has been started.</p> <p> <code>IDLE</code> - The session is able to accept a calculation.</p> <p> <code>BUSY</code> - The session is processing another task and is unable to accept a calculation.</p> <p> <code>TERMINATING</code> - The session is in the process of shutting down.</p> <p> <code>TERMINATED</code> - The session and its resources are no longer running.</p> <p> <code>DEGRADED</code> - The session has no healthy coordinators.</p> <p> <code>FAILED</code> - Due to a failure, the session and its resources are no longer running.</p>',
        }),
      ]),
    ),
  },
  { ref: 'TerminateSessionResponse' },
)

export type TerminateSessionResponse = Static<typeof TerminateSessionResponseSchema>

export const TerminateSessionRequestSchema = Type.Object(
  { SessionId: Type.Intersect([SessionIdSchema, Type.Any({ description: 'The session ID.' })]) },
  { ref: 'TerminateSessionRequest' },
)

export type TerminateSessionRequest = Static<typeof TerminateSessionRequestSchema>

export const UntagResourceOutputSchema = Type.Object({}, { ref: 'UntagResourceOutput' })

export type UntagResourceOutput = Static<typeof UntagResourceOutputSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { ref: 'TagKeyList' })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceInputSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description: 'Specifies the ARN of the resource from which tags are to be removed.',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({
        description:
          'A comma-separated list of one or more tag keys whose tags are to be removed from the specified resource.',
      }),
    ]),
  },
  { ref: 'UntagResourceInput' },
)

export type UntagResourceInput = Static<typeof UntagResourceInputSchema>

export const UpdateCapacityReservationOutputSchema = Type.Object(
  {},
  { ref: 'UpdateCapacityReservationOutput' },
)

export type UpdateCapacityReservationOutput = Static<typeof UpdateCapacityReservationOutputSchema>

export const UpdateCapacityReservationInputSchema = Type.Object(
  {
    TargetDpus: Type.Intersect([
      TargetDpusIntegerSchema,
      Type.Any({ description: 'The new number of requested data processing units.' }),
    ]),
    Name: Type.Intersect([
      CapacityReservationNameSchema,
      Type.Any({ description: 'The name of the capacity reservation.' }),
    ]),
  },
  { ref: 'UpdateCapacityReservationInput' },
)

export type UpdateCapacityReservationInput = Static<typeof UpdateCapacityReservationInputSchema>

export const UpdateDataCatalogOutputSchema = Type.Object({}, { ref: 'UpdateDataCatalogOutput' })

export type UpdateDataCatalogOutput = Static<typeof UpdateDataCatalogOutputSchema>

export const UpdateDataCatalogInputSchema = Type.Object(
  {
    Name: Type.Intersect([
      CatalogNameStringSchema,
      Type.Any({
        description:
          'The name of the data catalog to update. The catalog name must be unique for the Amazon Web Services account and can use a maximum of 127 alphanumeric, underscore, at sign, or hyphen characters. The remainder of the length constraint of 256 is reserved for use by Athena.',
      }),
    ]),
    Type: Type.Intersect([
      DataCatalogTypeSchema,
      Type.Any({
        description:
          'Specifies the type of data catalog to update. Specify <code>LAMBDA</code> for a federated catalog, <code>HIVE</code> for an external hive metastore, or <code>GLUE</code> for an Glue Data Catalog.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'New or modified text that describes the data catalog.' }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        ParametersMapSchema,
        Type.Any({
          description:
            '<p>Specifies the Lambda function or functions to use for updating the data catalog. This is a mapping whose values depend on the catalog type. </p> <ul> <li> <p>For the <code>HIVE</code> data catalog type, use the following syntax. The <code>metadata-function</code> parameter is required. <code>The sdk-version</code> parameter is optional and defaults to the currently supported version.</p> <p> <code>metadata-function=<i>lambda_arn</i>, sdk-version=<i>version_number</i> </code> </p> </li> <li> <p>For the <code>LAMBDA</code> data catalog type, use one of the following sets of required parameters, but not both.</p> <ul> <li> <p>If you have one Lambda function that processes metadata and another for reading the actual data, use the following syntax. Both parameters are required.</p> <p> <code>metadata-function=<i>lambda_arn</i>, record-function=<i>lambda_arn</i> </code> </p> </li> <li> <p> If you have a composite Lambda function that processes both metadata and data, use the following syntax to specify your Lambda function.</p> <p> <code>function=<i>lambda_arn</i> </code> </p> </li> </ul> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateDataCatalogInput' },
)

export type UpdateDataCatalogInput = Static<typeof UpdateDataCatalogInputSchema>

export const UpdateNamedQueryOutputSchema = Type.Object({}, { ref: 'UpdateNamedQueryOutput' })

export type UpdateNamedQueryOutput = Static<typeof UpdateNamedQueryOutputSchema>

export const NamedQueryDescriptionStringSchema = Type.String({
  ref: 'NamedQueryDescriptionString',
  minLength: 0,
  maxLength: 1024,
})

export type NamedQueryDescriptionString = Static<typeof NamedQueryDescriptionStringSchema>

export const UpdateNamedQueryInputSchema = Type.Object(
  {
    NamedQueryId: Type.Intersect([
      NamedQueryIdSchema,
      Type.Any({ description: 'The unique identifier (UUID) of the query.' }),
    ]),
    Name: Type.Intersect([NameStringSchema, Type.Any({ description: 'The name of the query.' })]),
    Description: Type.Optional(
      Type.Intersect([
        NamedQueryDescriptionStringSchema,
        Type.Any({ description: 'The query description.' }),
      ]),
    ),
    QueryString: Type.Intersect([
      QueryStringSchema,
      Type.Any({ description: 'The contents of the query with all query statements.' }),
    ]),
  },
  { ref: 'UpdateNamedQueryInput' },
)

export type UpdateNamedQueryInput = Static<typeof UpdateNamedQueryInputSchema>

export const UpdateNotebookOutputSchema = Type.Object({}, { ref: 'UpdateNotebookOutput' })

export type UpdateNotebookOutput = Static<typeof UpdateNotebookOutputSchema>

export const UpdateNotebookInputSchema = Type.Object(
  {
    NotebookId: Type.Intersect([
      NotebookIdSchema,
      Type.Any({ description: 'The ID of the notebook to update.' }),
    ]),
    Payload: Type.Intersect([
      PayloadSchema,
      Type.Any({ description: 'The updated content for the notebook.' }),
    ]),
    Type: Type.Intersect([
      NotebookTypeSchema,
      Type.Any({
        description:
          'The notebook content type. Currently, the only valid type is <code>IPYNB</code>.',
      }),
    ]),
    SessionId: Type.Optional(
      Type.Intersect([
        SessionIdSchema,
        Type.Any({
          description:
            'The active notebook session ID. Required if the notebook has an active session.',
        }),
      ]),
    ),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            '<p>A unique case-sensitive string used to ensure the request to create the notebook is idempotent (executes only once).</p> <important> <p>This token is listed as not required because Amazon Web Services SDKs (for example the Amazon Web Services SDK for Java) auto-generate the token for you. If you are not using the Amazon Web Services SDK or the Amazon Web Services CLI, you must provide this token or the action will fail.</p> </important>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateNotebookInput' },
)

export type UpdateNotebookInput = Static<typeof UpdateNotebookInputSchema>

export const UpdateNotebookMetadataOutputSchema = Type.Object(
  {},
  { ref: 'UpdateNotebookMetadataOutput' },
)

export type UpdateNotebookMetadataOutput = Static<typeof UpdateNotebookMetadataOutputSchema>

export const UpdateNotebookMetadataInputSchema = Type.Object(
  {
    NotebookId: Type.Intersect([
      NotebookIdSchema,
      Type.Any({ description: 'The ID of the notebook to update the metadata for.' }),
    ]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            '<p>A unique case-sensitive string used to ensure the request to create the notebook is idempotent (executes only once).</p> <important> <p>This token is listed as not required because Amazon Web Services SDKs (for example the Amazon Web Services SDK for Java) auto-generate the token for you. If you are not using the Amazon Web Services SDK or the Amazon Web Services CLI, you must provide this token or the action will fail.</p> </important>',
        }),
      ]),
    ),
    Name: Type.Intersect([
      NotebookNameSchema,
      Type.Any({ description: 'The name to update the notebook to.' }),
    ]),
  },
  { ref: 'UpdateNotebookMetadataInput' },
)

export type UpdateNotebookMetadataInput = Static<typeof UpdateNotebookMetadataInputSchema>

export const UpdatePreparedStatementOutputSchema = Type.Object(
  {},
  { ref: 'UpdatePreparedStatementOutput' },
)

export type UpdatePreparedStatementOutput = Static<typeof UpdatePreparedStatementOutputSchema>

export const UpdatePreparedStatementInputSchema = Type.Object(
  {
    StatementName: Type.Intersect([
      StatementNameSchema,
      Type.Any({ description: 'The name of the prepared statement.' }),
    ]),
    WorkGroup: Type.Intersect([
      WorkGroupNameSchema,
      Type.Any({ description: 'The workgroup for the prepared statement.' }),
    ]),
    QueryStatement: Type.Intersect([
      QueryStringSchema,
      Type.Any({ description: 'The query string for the prepared statement.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionStringSchema,
        Type.Any({ description: 'The description of the prepared statement.' }),
      ]),
    ),
  },
  { ref: 'UpdatePreparedStatementInput' },
)

export type UpdatePreparedStatementInput = Static<typeof UpdatePreparedStatementInputSchema>

export const UpdateWorkGroupOutputSchema = Type.Object({}, { ref: 'UpdateWorkGroupOutput' })

export type UpdateWorkGroupOutput = Static<typeof UpdateWorkGroupOutputSchema>

export const ResultConfigurationUpdatesSchema = Type.Object(
  {
    OutputLocation: Type.Optional(
      Type.Intersect([
        ResultOutputLocationSchema,
        Type.Any({
          description:
            'The location in Amazon S3 where your query and calculation results are stored, such as <code>s3://path/to/query/bucket/</code>. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/querying.html">Working with query results, recent queries, and output files</a>. If workgroup settings override client-side settings, then the query uses the location for the query results and the encryption configuration that are specified for the workgroup. The "workgroup settings override" is specified in <code>EnforceWorkGroupConfiguration</code> (true/false) in the <code>WorkGroupConfiguration</code>. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a>.',
        }),
      ]),
    ),
    RemoveOutputLocation: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'If set to "true", indicates that the previously-specified query results location (also known as a client-side setting) for queries in this workgroup should be ignored and set to null. If set to "false" or not set, and a value is present in the <code>OutputLocation</code> in <code>ResultConfigurationUpdates</code> (the client-side setting), the <code>OutputLocation</code> in the workgroup\'s <code>ResultConfiguration</code> will be updated with the new value. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/workgroups-settings-override.html">Workgroup Settings Override Client-Side Settings</a>.',
        }),
      ]),
    ),
    EncryptionConfiguration: Type.Optional(
      Type.Intersect([
        EncryptionConfigurationSchema,
        Type.Any({
          description: 'The encryption configuration for query and calculation results.',
        }),
      ]),
    ),
    RemoveEncryptionConfiguration: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'If set to "true", indicates that the previously-specified encryption configuration (also known as the client-side setting) for queries in this workgroup should be ignored and set to null. If set to "false" or not set, and a value is present in the <code>EncryptionConfiguration</code> in <code>ResultConfigurationUpdates</code> (the client-side setting), the <code>EncryptionConfiguration</code> in the workgroup\'s <code>ResultConfiguration</code> will be updated with the new value. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/workgroups-settings-override.html">Workgroup Settings Override Client-Side Settings</a>.',
        }),
      ]),
    ),
    ExpectedBucketOwner: Type.Optional(
      Type.Intersect([
        AwsAccountIdSchema,
        Type.Any({
          description:
            '<p>The Amazon Web Services account ID that you expect to be the owner of the Amazon S3 bucket specified by <a>ResultConfiguration$OutputLocation</a>. If set, Athena uses the value for <code>ExpectedBucketOwner</code> when it makes Amazon S3 calls to your specified output location. If the <code>ExpectedBucketOwner</code> Amazon Web Services account ID does not match the actual owner of the Amazon S3 bucket, the call fails with a permissions error.</p> <p>If workgroup settings override client-side settings, then the query uses the <code>ExpectedBucketOwner</code> setting that is specified for the workgroup, and also uses the location for storing query results specified in the workgroup. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a> and <a href="https://docs.aws.amazon.com/athena/latest/ug/workgroups-settings-override.html">Workgroup Settings Override Client-Side Settings</a>.</p>',
        }),
      ]),
    ),
    RemoveExpectedBucketOwner: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'If set to "true", removes the Amazon Web Services account ID previously specified for <a>ResultConfiguration$ExpectedBucketOwner</a>. If set to "false" or not set, and a value is present in the <code>ExpectedBucketOwner</code> in <code>ResultConfigurationUpdates</code> (the client-side setting), the <code>ExpectedBucketOwner</code> in the workgroup\'s <code>ResultConfiguration</code> is updated with the new value. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/workgroups-settings-override.html">Workgroup Settings Override Client-Side Settings</a>.',
        }),
      ]),
    ),
    AclConfiguration: Type.Optional(
      Type.Intersect([
        AclConfigurationSchema,
        Type.Any({ description: 'The ACL configuration for the query results.' }),
      ]),
    ),
    RemoveAclConfiguration: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'If set to <code>true</code>, indicates that the previously-specified ACL configuration for queries in this workgroup should be ignored and set to null. If set to <code>false</code> or not set, and a value is present in the <code>AclConfiguration</code> of <code>ResultConfigurationUpdates</code>, the <code>AclConfiguration</code> in the workgroup\'s <code>ResultConfiguration</code> is updated with the new value. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/workgroups-settings-override.html">Workgroup Settings Override Client-Side Settings</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResultConfigurationUpdates',
    description:
      'The information about the updates in the query results, such as output location and encryption configuration for the query results.',
  },
)

export type ResultConfigurationUpdates = Static<typeof ResultConfigurationUpdatesSchema>

export const WorkGroupConfigurationUpdatesSchema = Type.Object(
  {
    EnforceWorkGroupConfiguration: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'If set to "true", the settings for the workgroup override client-side settings. If set to "false" client-side settings are used. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/workgroups-settings-override.html">Workgroup Settings Override Client-Side Settings</a>.',
        }),
      ]),
    ),
    ResultConfigurationUpdates: Type.Optional(
      Type.Intersect([
        ResultConfigurationUpdatesSchema,
        Type.Any({
          description:
            'The result configuration information about the queries in this workgroup that will be updated. Includes the updated results location and an updated option for encrypting query results.',
        }),
      ]),
    ),
    PublishCloudWatchMetricsEnabled: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'Indicates whether this workgroup enables publishing metrics to Amazon CloudWatch.',
        }),
      ]),
    ),
    BytesScannedCutoffPerQuery: Type.Optional(
      Type.Intersect([
        BytesScannedCutoffValueSchema,
        Type.Any({
          description:
            'The upper limit (cutoff) for the amount of bytes a single query in a workgroup is allowed to scan.',
        }),
      ]),
    ),
    RemoveBytesScannedCutoffPerQuery: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'Indicates that the data usage control limit per query is removed. <a>WorkGroupConfiguration$BytesScannedCutoffPerQuery</a> ',
        }),
      ]),
    ),
    RequesterPaysEnabled: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'If set to <code>true</code>, allows members assigned to a workgroup to specify Amazon S3 Requester Pays buckets in queries. If set to <code>false</code>, workgroup members cannot query data from Requester Pays buckets, and queries that retrieve data from Requester Pays buckets cause an error. The default is <code>false</code>. For more information about Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/RequesterPaysBuckets.html">Requester Pays Buckets</a> in the <i>Amazon Simple Storage Service Developer Guide</i>.',
        }),
      ]),
    ),
    EngineVersion: Type.Optional(
      Type.Intersect([
        EngineVersionSchema,
        Type.Any({
          description:
            'The engine version requested when a workgroup is updated. After the update, all queries on the workgroup run on the requested engine version. If no value was previously set, the default is Auto. Queries on the <code>AmazonAthenaPreviewFunctionality</code> workgroup run on the preview engine regardless of this setting.',
        }),
      ]),
    ),
    RemoveCustomerContentEncryptionConfiguration: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            'Removes content encryption configuration from an Apache Spark-enabled Athena workgroup.',
        }),
      ]),
    ),
    AdditionalConfiguration: Type.Optional(
      Type.Intersect([
        NameStringSchema,
        Type.Any({
          description:
            'Contains a user defined string in JSON format for a Spark-enabled workgroup.',
        }),
      ]),
    ),
    ExecutionRole: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({ description: 'Contains the ARN of the execution role for the workgroup' }),
      ]),
    ),
    CustomerContentEncryptionConfiguration: Type.Optional(
      CustomerContentEncryptionConfigurationSchema,
    ),
    EnableMinimumEncryptionConfiguration: Type.Optional(
      Type.Intersect([
        BoxedBooleanSchema,
        Type.Any({
          description:
            '<p>Enforces a minimal level of encryption for the workgroup for query and calculation results that are written to Amazon S3. When enabled, workgroup users can set encryption only to the minimum level set by the administrator or higher when they submit queries. This setting does not apply to Spark-enabled workgroups.</p> <p>The <code>EnforceWorkGroupConfiguration</code> setting takes precedence over the <code>EnableMinimumEncryptionConfiguration</code> flag. This means that if <code>EnforceWorkGroupConfiguration</code> is true, the <code>EnableMinimumEncryptionConfiguration</code> flag is ignored, and the workgroup configuration for encryption is used.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'WorkGroupConfigurationUpdates',
    description:
      'The configuration information that will be updated for this workgroup, which includes the location in Amazon S3 where query and calculation results are stored, the encryption option, if any, used for query results, whether the Amazon CloudWatch Metrics are enabled for the workgroup, whether the workgroup settings override the client-side settings, and the data usage limit for the amount of bytes scanned per query, if it is specified.',
  },
)

export type WorkGroupConfigurationUpdates = Static<typeof WorkGroupConfigurationUpdatesSchema>

export const UpdateWorkGroupInputSchema = Type.Object(
  {
    WorkGroup: Type.Intersect([
      WorkGroupNameSchema,
      Type.Any({ description: 'The specified workgroup that will be updated.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        WorkGroupDescriptionStringSchema,
        Type.Any({ description: 'The workgroup description.' }),
      ]),
    ),
    ConfigurationUpdates: Type.Optional(
      Type.Intersect([
        WorkGroupConfigurationUpdatesSchema,
        Type.Any({ description: 'Contains configuration updates for an Athena SQL workgroup.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        WorkGroupStateSchema,
        Type.Any({
          description: 'The workgroup state that will be updated for the given workgroup.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateWorkGroupInput' },
)

export type UpdateWorkGroupInput = Static<typeof UpdateWorkGroupInputSchema>

export const KeyStringSchema = Type.String({ ref: 'KeyString', minLength: 1, maxLength: 255 })

export type KeyString = Static<typeof KeyStringSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
