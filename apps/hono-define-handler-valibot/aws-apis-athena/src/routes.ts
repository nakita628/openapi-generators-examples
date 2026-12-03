import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const NameStringSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type NameString = v.InferOutput<typeof NameStringSchema>

export const DescriptionStringSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type DescriptionString = v.InferOutput<typeof DescriptionStringSchema>

export const DatabaseStringSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type DatabaseString = v.InferOutput<typeof DatabaseStringSchema>

export const QueryStringSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(262144))

export type QueryString = v.InferOutput<typeof QueryStringSchema>

export const NamedQueryIdSchema = v.pipe(
  v.string(),
  v.regex(/\S+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type NamedQueryId = v.InferOutput<typeof NamedQueryIdSchema>

export const WorkGroupNameSchema = v.pipe(v.string(), v.regex(/[a-zA-Z0-9._-]{1,128}/))

export type WorkGroupName = v.InferOutput<typeof WorkGroupNameSchema>

export const NamedQuerySchema = v.pipe(
  v.object({
    Name: v.intersect([NameStringSchema, v.pipe(v.any(), v.description('The query name.'))]),
    Description: v.optional(
      v.intersect([
        DescriptionStringSchema,
        v.pipe(v.any(), v.description('The query description.')),
      ]),
    ),
    Database: v.intersect([
      DatabaseStringSchema,
      v.pipe(v.any(), v.description('The database to which the query belongs.')),
    ]),
    QueryString: v.intersect([
      QueryStringSchema,
      v.pipe(v.any(), v.description('The SQL statements that make up the query.')),
    ]),
    NamedQueryId: v.optional(
      v.intersect([
        NamedQueryIdSchema,
        v.pipe(v.any(), v.description('The unique identifier of the query.')),
      ]),
    ),
    WorkGroup: v.optional(
      v.intersect([
        WorkGroupNameSchema,
        v.pipe(v.any(), v.description('The name of the workgroup that contains the named query.')),
      ]),
    ),
  }),
  v.description(
    'A query, where <code>QueryString</code> contains the SQL statements that make up the query.',
  ),
)

export type NamedQuery = v.InferOutput<typeof NamedQuerySchema>

export const NamedQueryListSchema = v.array(NamedQuerySchema)

export type NamedQueryList = v.InferOutput<typeof NamedQueryListSchema>

export const ErrorCodeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.description(
    'The error code returned when the query execution failed to process, or when the processing request for the named query failed.',
  ),
)

export type ErrorCode = v.InferOutput<typeof ErrorCodeSchema>

export const ErrorMessageSchema = v.string()

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const UnprocessedNamedQueryIdSchema = v.pipe(
  v.partial(
    v.object({
      NamedQueryId: v.intersect([
        NamedQueryIdSchema,
        v.pipe(v.any(), v.description('The unique identifier of the named query.')),
      ]),
      ErrorCode: v.intersect([
        ErrorCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The error code returned when the processing request for the named query failed, if applicable.',
          ),
        ),
      ]),
      ErrorMessage: v.intersect([
        ErrorMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The error message returned when the processing request for the named query failed, if applicable.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about a named query ID that could not be processed.'),
)

export type UnprocessedNamedQueryId = v.InferOutput<typeof UnprocessedNamedQueryIdSchema>

export const UnprocessedNamedQueryIdListSchema = v.array(UnprocessedNamedQueryIdSchema)

export type UnprocessedNamedQueryIdList = v.InferOutput<typeof UnprocessedNamedQueryIdListSchema>

export const BatchGetNamedQueryOutputSchema = v.partial(
  v.object({
    NamedQueries: v.intersect([
      NamedQueryListSchema,
      v.pipe(v.any(), v.description('Information about the named query IDs submitted.')),
    ]),
    UnprocessedNamedQueryIds: v.intersect([
      UnprocessedNamedQueryIdListSchema,
      v.pipe(v.any(), v.description('Information about provided query IDs.')),
    ]),
  }),
)

export type BatchGetNamedQueryOutput = v.InferOutput<typeof BatchGetNamedQueryOutputSchema>

export const NamedQueryIdListSchema = v.pipe(
  v.array(NamedQueryIdSchema),
  v.minLength(1),
  v.maxLength(50),
)

export type NamedQueryIdList = v.InferOutput<typeof NamedQueryIdListSchema>

export const BatchGetNamedQueryInputSchema = v.pipe(
  v.object({
    NamedQueryIds: v.intersect([
      NamedQueryIdListSchema,
      v.pipe(v.any(), v.description('An array of query IDs.')),
    ]),
  }),
  v.description('Contains an array of named query IDs.'),
)

export type BatchGetNamedQueryInput = v.InferOutput<typeof BatchGetNamedQueryInputSchema>

export const InternalServerExceptionSchema = v.any()

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const StatementNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z_][a-zA-Z0-9_@:]{1,256}/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type StatementName = v.InferOutput<typeof StatementNameSchema>

export const DateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Date = v.InferOutput<typeof DateSchema>

export const PreparedStatementSchema = v.pipe(
  v.partial(
    v.object({
      StatementName: v.intersect([
        StatementNameSchema,
        v.pipe(v.any(), v.description('The name of the prepared statement.')),
      ]),
      QueryStatement: v.intersect([
        QueryStringSchema,
        v.pipe(v.any(), v.description('The query string for the prepared statement.')),
      ]),
      WorkGroupName: v.intersect([
        WorkGroupNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the workgroup to which the prepared statement belongs.'),
        ),
      ]),
      Description: v.intersect([
        DescriptionStringSchema,
        v.pipe(v.any(), v.description('The description of the prepared statement.')),
      ]),
      LastModifiedTime: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The last modified time of the prepared statement.')),
      ]),
    }),
  ),
  v.description('A prepared SQL statement for use with Athena.'),
)

export type PreparedStatement = v.InferOutput<typeof PreparedStatementSchema>

export const PreparedStatementDetailsListSchema = v.array(PreparedStatementSchema)

export type PreparedStatementDetailsList = v.InferOutput<typeof PreparedStatementDetailsListSchema>

export const UnprocessedPreparedStatementNameSchema = v.pipe(
  v.partial(
    v.object({
      StatementName: v.intersect([
        StatementNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of a prepared statement that could not be returned due to an error.',
          ),
        ),
      ]),
      ErrorCode: v.intersect([
        ErrorCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The error code returned when the request for the prepared statement failed.',
          ),
        ),
      ]),
      ErrorMessage: v.intersect([
        ErrorMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The error message containing the reason why the prepared statement could not be returned. The following error messages are possible:</p> <ul> <li> <p> <code>INVALID_INPUT</code> - The name of the prepared statement that was provided is not valid (for example, the name is too long).</p> </li> <li> <p> <code>STATEMENT_NOT_FOUND</code> - A prepared statement with the name provided could not be found.</p> </li> <li> <p> <code>UNAUTHORIZED</code> - The requester does not have permission to access the workgroup that contains the prepared statement.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('The name of a prepared statement that could not be returned.'),
)

export type UnprocessedPreparedStatementName = v.InferOutput<
  typeof UnprocessedPreparedStatementNameSchema
>

export const UnprocessedPreparedStatementNameListSchema = v.array(
  UnprocessedPreparedStatementNameSchema,
)

export type UnprocessedPreparedStatementNameList = v.InferOutput<
  typeof UnprocessedPreparedStatementNameListSchema
>

export const BatchGetPreparedStatementOutputSchema = v.partial(
  v.object({
    PreparedStatements: v.intersect([
      PreparedStatementDetailsListSchema,
      v.pipe(v.any(), v.description('The list of prepared statements returned.')),
    ]),
    UnprocessedPreparedStatementNames: v.intersect([
      UnprocessedPreparedStatementNameListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of one or more prepared statements that were requested but could not be returned.',
        ),
      ),
    ]),
  }),
)

export type BatchGetPreparedStatementOutput = v.InferOutput<
  typeof BatchGetPreparedStatementOutputSchema
>

export const PreparedStatementNameListSchema = v.array(StatementNameSchema)

export type PreparedStatementNameList = v.InferOutput<typeof PreparedStatementNameListSchema>

export const BatchGetPreparedStatementInputSchema = v.object({
  PreparedStatementNames: v.intersect([
    PreparedStatementNameListSchema,
    v.pipe(v.any(), v.description('A list of prepared statement names to return.')),
  ]),
  WorkGroup: v.intersect([
    WorkGroupNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the workgroup to which the prepared statements belong.'),
    ),
  ]),
})

export type BatchGetPreparedStatementInput = v.InferOutput<
  typeof BatchGetPreparedStatementInputSchema
>

export const QueryExecutionIdSchema = v.pipe(
  v.string(),
  v.regex(/\S+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type QueryExecutionId = v.InferOutput<typeof QueryExecutionIdSchema>

export const StatementTypeSchema = v.picklist(['DDL', 'DML', 'UTILITY'])

export type StatementType = v.InferOutput<typeof StatementTypeSchema>

export const ResultOutputLocationSchema = v.string()

export type ResultOutputLocation = v.InferOutput<typeof ResultOutputLocationSchema>

export const EncryptionOptionSchema = v.picklist(['SSE_S3', 'SSE_KMS', 'CSE_KMS'])

export type EncryptionOption = v.InferOutput<typeof EncryptionOptionSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const EncryptionConfigurationSchema = v.pipe(
  v.object({
    EncryptionOption: v.intersect([
      EncryptionOptionSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Indicates whether Amazon S3 server-side encryption with Amazon S3-managed keys (<code>SSE_S3</code>), server-side encryption with KMS-managed keys (<code>SSE_KMS</code>), or client-side encryption with KMS-managed keys (<code>CSE_KMS</code>) is used.</p> <p>If a query runs in a workgroup and the workgroup overrides client-side settings, then the workgroup's setting for encryption is used. It specifies whether query results must be encrypted, for all queries that run in this workgroup. </p>",
        ),
      ),
    ]),
    KmsKey: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'For <code>SSE_KMS</code> and <code>CSE_KMS</code>, this is the KMS key ARN or ID.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'If query and calculation results are encrypted in Amazon S3, indicates the encryption option used (for example, <code>SSE_KMS</code> or <code>CSE_KMS</code>) and key information.',
  ),
)

export type EncryptionConfiguration = v.InferOutput<typeof EncryptionConfigurationSchema>

export const AwsAccountIdSchema = v.pipe(v.string(), v.regex(/^[0-9]+$/), v.codePoints(12))

export type AwsAccountId = v.InferOutput<typeof AwsAccountIdSchema>

export const S3AclOptionSchema = v.literal('BUCKET_OWNER_FULL_CONTROL')

export type S3AclOption = v.InferOutput<typeof S3AclOptionSchema>

export const AclConfigurationSchema = v.pipe(
  v.object({
    S3AclOption: v.intersect([
      S3AclOptionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon S3 canned ACL that Athena should specify when storing query results. Currently the only supported canned ACL is <code>BUCKET_OWNER_FULL_CONTROL</code>. If a query runs in a workgroup and the workgroup overrides client-side settings, then the Amazon S3 canned ACL specified in the workgroup\'s settings is used for all queries that run in the workgroup. For more information about Amazon S3 canned ACLs, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/acl-overview.html#canned-acl">Canned ACL</a> in the <i>Amazon S3 User Guide</i>.',
        ),
      ),
    ]),
  }),
  v.description(
    'Indicates that an Amazon S3 canned ACL should be set to control ownership of stored query results. When Athena stores query results in Amazon S3, the canned ACL is set with the <code>x-amz-acl</code> request header. For more information about S3 Object Ownership, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/about-object-ownership.html#object-ownership-overview">Object Ownership settings</a> in the <i>Amazon S3 User Guide</i>.',
  ),
)

export type AclConfiguration = v.InferOutput<typeof AclConfigurationSchema>

export const ResultConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      OutputLocation: v.intersect([
        ResultOutputLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The location in Amazon S3 where your query and calculation results are stored, such as <code>s3://path/to/query/bucket/</code>. To run the query, you must specify the query results location using one of the ways: either for individual queries using either this setting (client-side), or in the workgroup, using <a>WorkGroupConfiguration</a>. If none of them is set, Athena issues an error that no output location is provided. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/querying.html">Working with query results, recent queries, and output files</a>. If workgroup settings override client-side settings, then the query uses the settings specified for the workgroup. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a>.',
          ),
        ),
      ]),
      EncryptionConfiguration: v.intersect([
        EncryptionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'If query and calculation results are encrypted in Amazon S3, indicates the encryption option used (for example, <code>SSE_KMS</code> or <code>CSE_KMS</code>) and key information. This is a client-side setting. If workgroup settings override client-side settings, then the query uses the encryption configuration that is specified for the workgroup, and also uses the location for storing query results specified in the workgroup. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a> and <a href="https://docs.aws.amazon.com/athena/latest/ug/workgroups-settings-override.html">Workgroup Settings Override Client-Side Settings</a>.',
          ),
        ),
      ]),
      ExpectedBucketOwner: v.intersect([
        AwsAccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Web Services account ID that you expect to be the owner of the Amazon S3 bucket specified by <a>ResultConfiguration$OutputLocation</a>. If set, Athena uses the value for <code>ExpectedBucketOwner</code> when it makes Amazon S3 calls to your specified output location. If the <code>ExpectedBucketOwner</code> Amazon Web Services account ID does not match the actual owner of the Amazon S3 bucket, the call fails with a permissions error.</p> <p>This is a client-side setting. If workgroup settings override client-side settings, then the query uses the <code>ExpectedBucketOwner</code> setting that is specified for the workgroup, and also uses the location for storing query results specified in the workgroup. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a> and <a href="https://docs.aws.amazon.com/athena/latest/ug/workgroups-settings-override.html">Workgroup Settings Override Client-Side Settings</a>.</p>',
          ),
        ),
      ]),
      AclConfiguration: v.intersect([
        AclConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates that an Amazon S3 canned ACL should be set to control ownership of stored query results. Currently the only supported canned ACL is <code>BUCKET_OWNER_FULL_CONTROL</code>. This is a client-side setting. If workgroup settings override client-side settings, then the query uses the ACL configuration that is specified for the workgroup, and also uses the location for storing query results specified in the workgroup. For more information, see <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a> and <a href="https://docs.aws.amazon.com/athena/latest/ug/workgroups-settings-override.html">Workgroup Settings Override Client-Side Settings</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The location in Amazon S3 where query and calculation results are stored and the encryption option, if any, used for query and calculation results. These are known as "client-side settings". If workgroup settings override client-side settings, then the query uses the workgroup settings.',
  ),
)

export type ResultConfiguration = v.InferOutput<typeof ResultConfigurationSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const AgeSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10080))

export type Age = v.InferOutput<typeof AgeSchema>

export const ResultReuseByAgeConfigurationSchema = v.pipe(
  v.object({
    Enabled: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'True if previous query results can be reused when the query is run; otherwise, false. The default is false.',
        ),
      ),
    ]),
    MaxAgeInMinutes: v.optional(
      v.intersect([
        AgeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies, in minutes, the maximum age of a previous query result that Athena should consider for reuse. The default is 60.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Specifies whether previous query results are reused, and if so, their maximum age.',
  ),
)

export type ResultReuseByAgeConfiguration = v.InferOutput<
  typeof ResultReuseByAgeConfigurationSchema
>

export const ResultReuseConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      ResultReuseByAgeConfiguration: v.intersect([
        ResultReuseByAgeConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether previous query results are reused, and if so, their maximum age.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies the query result reuse behavior for the query.'),
)

export type ResultReuseConfiguration = v.InferOutput<typeof ResultReuseConfigurationSchema>

export const CatalogNameStringSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type CatalogNameString = v.InferOutput<typeof CatalogNameStringSchema>

export const QueryExecutionContextSchema = v.pipe(
  v.partial(
    v.object({
      Database: v.intersect([
        DatabaseStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the database used in the query execution. The database must exist in the catalog.',
          ),
        ),
      ]),
      Catalog: v.intersect([
        CatalogNameStringSchema,
        v.pipe(v.any(), v.description('The name of the data catalog used in the query execution.')),
      ]),
    }),
  ),
  v.description('The database and data catalog context in which the query execution occurs.'),
)

export type QueryExecutionContext = v.InferOutput<typeof QueryExecutionContextSchema>

export const QueryExecutionStateSchema = v.picklist([
  'QUEUED',
  'RUNNING',
  'SUCCEEDED',
  'FAILED',
  'CANCELLED',
])

export type QueryExecutionState = v.InferOutput<typeof QueryExecutionStateSchema>

export const ErrorCategorySchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(3))

export type ErrorCategory = v.InferOutput<typeof ErrorCategorySchema>

export const ErrorTypeSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9999))

export type ErrorType = v.InferOutput<typeof ErrorTypeSchema>

export const AthenaErrorSchema = v.pipe(
  v.partial(
    v.object({
      ErrorCategory: v.intersect([
        ErrorCategorySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An integer value that specifies the category of a query failure error. The following list shows the category for each integer value.</p> <p> <b>1</b> - System</p> <p> <b>2</b> - User</p> <p> <b>3</b> - Other</p>',
          ),
        ),
      ]),
      ErrorType: v.intersect([
        ErrorTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'An integer value that provides specific information about an Athena query error. For the meaning of specific values, see the <a href="https://docs.aws.amazon.com/athena/latest/ug/error-reference.html#error-reference-error-type-reference">Error Type Reference</a> in the <i>Amazon Athena User Guide</i>.',
          ),
        ),
      ]),
      Retryable: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('True if the query might succeed if resubmitted.')),
      ]),
      ErrorMessage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Contains a short description of the error that occurred.')),
      ]),
    }),
  ),
  v.description(
    'Provides information about an Athena query error. The <code>AthenaError</code> feature provides standardized error information to help you understand failed queries and take steps after a query failure occurs. <code>AthenaError</code> includes an <code>ErrorCategory</code> field that specifies whether the cause of the failed query is due to system error, user error, or other error.',
  ),
)

export type AthenaError = v.InferOutput<typeof AthenaErrorSchema>

export const QueryExecutionStatusSchema = v.pipe(
  v.partial(
    v.object({
      State: v.intersect([
        QueryExecutionStateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The state of query execution. <code>QUEUED</code> indicates that the query has been submitted to the service, and Athena will execute the query as soon as resources are available. <code>RUNNING</code> indicates that the query is in execution phase. <code>SUCCEEDED</code> indicates that the query completed without errors. <code>FAILED</code> indicates that the query experienced an error and did not complete processing. <code>CANCELLED</code> indicates that a user input interrupted query execution.</p> <note> <p>Athena automatically retries your queries in cases of certain transient errors. As a result, you may see the query state transition from <code>RUNNING</code> or <code>FAILED</code> to <code>QUEUED</code>. </p> </note>',
          ),
        ),
      ]),
      StateChangeReason: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Further detail about the status of the query.')),
      ]),
      SubmissionDateTime: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The date and time that the query was submitted.')),
      ]),
      CompletionDateTime: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The date and time that the query completed.')),
      ]),
      AthenaError: v.intersect([
        AthenaErrorSchema,
        v.pipe(v.any(), v.description('Provides information about an Athena query error.')),
      ]),
    }),
  ),
  v.description(
    'The completion date, current state, submission time, and state change reason (if applicable) for the query execution.',
  ),
)

export type QueryExecutionStatus = v.InferOutput<typeof QueryExecutionStatusSchema>

export const LongSchema = v.pipe(v.number(), v.integer())

export type Long = v.InferOutput<typeof LongSchema>

export const ResultReuseInformationSchema = v.pipe(
  v.object({
    ReusedPreviousResult: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'True if a previous query result was reused; false if the result was generated from a new run of the query.',
        ),
      ),
    ]),
  }),
  v.description('Contains information about whether the result of a previous query was reused.'),
)

export type ResultReuseInformation = v.InferOutput<typeof ResultReuseInformationSchema>

export const QueryExecutionStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      EngineExecutionTimeInMillis: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description('The number of milliseconds that the query took to execute.'),
        ),
      ]),
      DataScannedInBytes: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The number of bytes in the data that was queried.')),
      ]),
      DataManifestLocation: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The location and file name of a data manifest file. The manifest file is saved to the Athena query results location in Amazon S3. The manifest file tracks files that the query wrote to Amazon S3. If the query fails, the manifest file also tracks files that the query intended to write. The manifest is useful for identifying orphaned files resulting from a failed query. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/querying.html">Working with Query Results, Output Files, and Query History</a> in the <i>Amazon Athena User Guide</i>.',
          ),
        ),
      ]),
      TotalExecutionTimeInMillis: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description('The number of milliseconds that Athena took to run the query.'),
        ),
      ]),
      QueryQueueTimeInMillis: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of milliseconds that the query was in your query queue waiting for resources. Note that if transient errors occur, Athena might automatically add the query back to the queue.',
          ),
        ),
      ]),
      QueryPlanningTimeInMillis: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of milliseconds that Athena took to plan the query processing flow. This includes the time spent retrieving table partitions from the data source. Note that because the query engine performs the query planning, query planning time is a subset of engine processing time.',
          ),
        ),
      ]),
      ServiceProcessingTimeInMillis: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of milliseconds that Athena took to finalize and publish the query results after the query engine finished running the query.',
          ),
        ),
      ]),
      ResultReuseInformation: v.intersect([
        ResultReuseInformationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains information about whether previous query results were reused for the query.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The amount of data scanned during the query execution and the amount of time that it took to execute, and the type of statement that was run.',
  ),
)

export type QueryExecutionStatistics = v.InferOutput<typeof QueryExecutionStatisticsSchema>

export const EngineVersionSchema = v.pipe(
  v.partial(
    v.object({
      SelectedEngineVersion: v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The engine version requested by the user. Possible values are determined by the output of <code>ListEngineVersions</code>, including AUTO. The default is AUTO.',
          ),
        ),
      ]),
      EffectiveEngineVersion: v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Read only. The engine version on which the query runs. If the user requests a valid engine version other than Auto, the effective engine version is the same as the engine version that the user requested. If the user requests Auto, the effective engine version is chosen by Athena. When a request to update the engine version is made by a <code>CreateWorkGroup</code> or <code>UpdateWorkGroup</code> operation, the <code>EffectiveEngineVersion</code> field is ignored.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The Athena engine version for running queries, or the PySpark engine version for running sessions.',
  ),
)

export type EngineVersion = v.InferOutput<typeof EngineVersionSchema>

export const ExecutionParameterSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type ExecutionParameter = v.InferOutput<typeof ExecutionParameterSchema>

export const ExecutionParametersSchema = v.pipe(v.array(ExecutionParameterSchema), v.minLength(1))

export type ExecutionParameters = v.InferOutput<typeof ExecutionParametersSchema>

export const QueryExecutionSchema = v.pipe(
  v.partial(
    v.object({
      QueryExecutionId: v.intersect([
        QueryExecutionIdSchema,
        v.pipe(v.any(), v.description('The unique identifier for each query execution.')),
      ]),
      Query: v.intersect([
        QueryStringSchema,
        v.pipe(v.any(), v.description('The SQL query statements which the query execution ran.')),
      ]),
      StatementType: v.intersect([
        StatementTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of query statement that was run. <code>DDL</code> indicates DDL query statements. <code>DML</code> indicates DML (Data Manipulation Language) query statements, such as <code>CREATE TABLE AS SELECT</code>. <code>UTILITY</code> indicates query statements other than DDL and DML, such as <code>SHOW CREATE TABLE</code>, or <code>DESCRIBE TABLE</code>.',
          ),
        ),
      ]),
      ResultConfiguration: v.intersect([
        ResultConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The location in Amazon S3 where query and calculation results are stored and the encryption option, if any, used for query results. These are known as "client-side settings". If workgroup settings override client-side settings, then the query uses the location for the query results and the encryption configuration that are specified for the workgroup.',
          ),
        ),
      ]),
      ResultReuseConfiguration: v.intersect([
        ResultReuseConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the query result reuse behavior that was used for the query.'),
        ),
      ]),
      QueryExecutionContext: v.intersect([
        QueryExecutionContextSchema,
        v.pipe(v.any(), v.description('The database in which the query execution occurred.')),
      ]),
      Status: v.intersect([
        QueryExecutionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The completion date, current state, submission time, and state change reason (if applicable) for the query execution.',
          ),
        ),
      ]),
      Statistics: v.intersect([
        QueryExecutionStatisticsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Query execution statistics, such as the amount of data scanned, the amount of time that the query took to process, and the type of statement that was run.',
          ),
        ),
      ]),
      WorkGroup: v.intersect([
        WorkGroupNameSchema,
        v.pipe(v.any(), v.description('The name of the workgroup in which the query ran.')),
      ]),
      EngineVersion: v.intersect([
        EngineVersionSchema,
        v.pipe(v.any(), v.description('The engine version that executed the query.')),
      ]),
      ExecutionParameters: v.intersect([
        ExecutionParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of values for the parameters in a query. The values are applied sequentially to the parameters in the query in the order in which the parameters occur. The list of parameters is not returned in the response.',
          ),
        ),
      ]),
      SubstatementType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The kind of query statement that was run.')),
      ]),
    }),
  ),
  v.description('Information about a single instance of a query execution.'),
)

export type QueryExecution = v.InferOutput<typeof QueryExecutionSchema>

export const QueryExecutionListSchema = v.array(QueryExecutionSchema)

export type QueryExecutionList = v.InferOutput<typeof QueryExecutionListSchema>

export const UnprocessedQueryExecutionIdSchema = v.pipe(
  v.partial(
    v.object({
      QueryExecutionId: v.intersect([
        QueryExecutionIdSchema,
        v.pipe(v.any(), v.description('The unique identifier of the query execution.')),
      ]),
      ErrorCode: v.intersect([
        ErrorCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The error code returned when the query execution failed to process, if applicable.',
          ),
        ),
      ]),
      ErrorMessage: v.intersect([
        ErrorMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The error message returned when the query execution failed to process, if applicable.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes a query execution that failed to process.'),
)

export type UnprocessedQueryExecutionId = v.InferOutput<typeof UnprocessedQueryExecutionIdSchema>

export const UnprocessedQueryExecutionIdListSchema = v.array(UnprocessedQueryExecutionIdSchema)

export type UnprocessedQueryExecutionIdList = v.InferOutput<
  typeof UnprocessedQueryExecutionIdListSchema
>

export const BatchGetQueryExecutionOutputSchema = v.partial(
  v.object({
    QueryExecutions: v.intersect([
      QueryExecutionListSchema,
      v.pipe(v.any(), v.description('Information about a query execution.')),
    ]),
    UnprocessedQueryExecutionIds: v.intersect([
      UnprocessedQueryExecutionIdListSchema,
      v.pipe(v.any(), v.description('Information about the query executions that failed to run.')),
    ]),
  }),
)

export type BatchGetQueryExecutionOutput = v.InferOutput<typeof BatchGetQueryExecutionOutputSchema>

export const QueryExecutionIdListSchema = v.pipe(
  v.array(QueryExecutionIdSchema),
  v.minLength(1),
  v.maxLength(50),
)

export type QueryExecutionIdList = v.InferOutput<typeof QueryExecutionIdListSchema>

export const BatchGetQueryExecutionInputSchema = v.pipe(
  v.object({
    QueryExecutionIds: v.intersect([
      QueryExecutionIdListSchema,
      v.pipe(v.any(), v.description('An array of query execution IDs.')),
    ]),
  }),
  v.description('Contains an array of query execution IDs.'),
)

export type BatchGetQueryExecutionInput = v.InferOutput<typeof BatchGetQueryExecutionInputSchema>

export const CancelCapacityReservationOutputSchema = v.partial(v.object({}))

export type CancelCapacityReservationOutput = v.InferOutput<
  typeof CancelCapacityReservationOutputSchema
>

export const CapacityReservationNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9._-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type CapacityReservationName = v.InferOutput<typeof CapacityReservationNameSchema>

export const CancelCapacityReservationInputSchema = v.object({
  Name: v.intersect([
    CapacityReservationNameSchema,
    v.pipe(v.any(), v.description('The name of the capacity reservation to cancel.')),
  ]),
})

export type CancelCapacityReservationInput = v.InferOutput<
  typeof CancelCapacityReservationInputSchema
>

export const CreateCapacityReservationOutputSchema = v.partial(v.object({}))

export type CreateCapacityReservationOutput = v.InferOutput<
  typeof CreateCapacityReservationOutputSchema
>

export const TargetDpusIntegerSchema = v.pipe(v.number(), v.integer(), v.minValue(24))

export type TargetDpusInteger = v.InferOutput<typeof TargetDpusIntegerSchema>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([
        TagKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'A tag key. The tag key length is from 1 to 128 Unicode characters in UTF-8. You can use letters and numbers representable in UTF-8, and the following characters: + - = . _ : / @. Tag keys are case-sensitive and must be unique per resource. ',
          ),
        ),
      ]),
      Value: v.intersect([
        TagValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'A tag value. The tag value length is from 0 to 256 Unicode characters in UTF-8. You can use letters and numbers representable in UTF-8, and the following characters: + - = . _ : / @. Tag values are case-sensitive. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A label that you assign to a resource. Athena resources include workgroups, data catalogs, and capacity reservations. Each tag consists of a key and an optional value, both of which you define. For example, you can use tags to categorize Athena resources by purpose, owner, or environment. Use a consistent set of tag keys to make it easier to search and filter the resources in your account. For best practices, see <a href="https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html">Tagging Best Practices</a>. Tag keys can be from 1 to 128 UTF-8 Unicode characters, and tag values can be from 0 to 256 UTF-8 Unicode characters. Tags can use letters and numbers representable in UTF-8, and the following characters: + - = . _ : / @. Tag keys and values are case-sensitive. Tag keys must be unique per resource. If you specify more than one tag, separate them by commas. ',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.array(TagSchema)

export type TagList = v.InferOutput<typeof TagListSchema>

export const CreateCapacityReservationInputSchema = v.object({
  TargetDpus: v.intersect([
    TargetDpusIntegerSchema,
    v.pipe(v.any(), v.description('The number of requested data processing units.')),
  ]),
  Name: v.intersect([
    CapacityReservationNameSchema,
    v.pipe(v.any(), v.description('The name of the capacity reservation to create.')),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags for the capacity reservation.')),
    ]),
  ),
})

export type CreateCapacityReservationInput = v.InferOutput<
  typeof CreateCapacityReservationInputSchema
>

export const CreateDataCatalogOutputSchema = v.partial(v.object({}))

export type CreateDataCatalogOutput = v.InferOutput<typeof CreateDataCatalogOutputSchema>

export const DataCatalogTypeSchema = v.picklist(['LAMBDA', 'GLUE', 'HIVE'])

export type DataCatalogType = v.InferOutput<typeof DataCatalogTypeSchema>

export const ParametersMapValueSchema = v.pipe(v.string(), v.maxCodePoints(51200))

export type ParametersMapValue = v.InferOutput<typeof ParametersMapValueSchema>

export const ParametersMapSchema = v.record(v.string(), ParametersMapValueSchema)

export type ParametersMap = v.InferOutput<typeof ParametersMapSchema>

export const CreateDataCatalogInputSchema = v.object({
  Name: v.intersect([
    CatalogNameStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the data catalog to create. The catalog name must be unique for the Amazon Web Services account and can use a maximum of 127 alphanumeric, underscore, at sign, or hyphen characters. The remainder of the length constraint of 256 is reserved for use by Athena.',
      ),
    ),
  ]),
  Type: v.intersect([
    DataCatalogTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The type of data catalog to create: <code>LAMBDA</code> for a federated catalog, <code>HIVE</code> for an external hive metastore, or <code>GLUE</code> for an Glue Data Catalog.',
      ),
    ),
  ]),
  Description: v.optional(
    v.intersect([
      DescriptionStringSchema,
      v.pipe(v.any(), v.description('A description of the data catalog to be created.')),
    ]),
  ),
  Parameters: v.optional(
    v.intersect([
      ParametersMapSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the Lambda function or functions to use for creating the data catalog. This is a mapping whose values depend on the catalog type. </p> <ul> <li> <p>For the <code>HIVE</code> data catalog type, use the following syntax. The <code>metadata-function</code> parameter is required. <code>The sdk-version</code> parameter is optional and defaults to the currently supported version.</p> <p> <code>metadata-function=<i>lambda_arn</i>, sdk-version=<i>version_number</i> </code> </p> </li> <li> <p>For the <code>LAMBDA</code> data catalog type, use one of the following sets of required parameters, but not both.</p> <ul> <li> <p>If you have one Lambda function that processes metadata and another for reading the actual data, use the following syntax. Both parameters are required.</p> <p> <code>metadata-function=<i>lambda_arn</i>, record-function=<i>lambda_arn</i> </code> </p> </li> <li> <p> If you have a composite Lambda function that processes both metadata and data, use the following syntax to specify your Lambda function.</p> <p> <code>function=<i>lambda_arn</i> </code> </p> </li> </ul> </li> <li> <p>The <code>GLUE</code> type takes a catalog ID parameter and is required. The <code> <i>catalog_id</i> </code> is the account ID of the Amazon Web Services account to which the Glue Data Catalog belongs.</p> <p> <code>catalog-id=<i>catalog_id</i> </code> </p> <ul> <li> <p>The <code>GLUE</code> data catalog type also applies to the default <code>AwsDataCatalog</code> that already exists in your account, of which you can have only one and cannot modify.</p> </li> <li> <p>Queries that specify a Glue Data Catalog other than the default <code>AwsDataCatalog</code> must be run on Athena engine version 2.</p> </li> <li> <p>In Regions where Athena engine version 2 is not available, creating new Glue data catalogs results in an <code>INVALID_INPUT</code> error.</p> </li> </ul> </li> </ul>',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description('A list of comma separated tags to add to the data catalog that is created.'),
      ),
    ]),
  ),
})

export type CreateDataCatalogInput = v.InferOutput<typeof CreateDataCatalogInputSchema>

export const CreateNamedQueryOutputSchema = v.partial(
  v.object({
    NamedQueryId: v.intersect([
      NamedQueryIdSchema,
      v.pipe(v.any(), v.description('The unique ID of the query.')),
    ]),
  }),
)

export type CreateNamedQueryOutput = v.InferOutput<typeof CreateNamedQueryOutputSchema>

export const IdempotencyTokenSchema = v.pipe(v.string(), v.minCodePoints(32), v.maxCodePoints(128))

export type IdempotencyToken = v.InferOutput<typeof IdempotencyTokenSchema>

export const CreateNamedQueryInputSchema = v.object({
  Name: v.intersect([NameStringSchema, v.pipe(v.any(), v.description('The query name.'))]),
  Description: v.optional(
    v.intersect([
      DescriptionStringSchema,
      v.pipe(v.any(), v.description('The query description.')),
    ]),
  ),
  Database: v.intersect([
    DatabaseStringSchema,
    v.pipe(v.any(), v.description('The database to which the query belongs.')),
  ]),
  QueryString: v.intersect([
    QueryStringSchema,
    v.pipe(v.any(), v.description('The contents of the query with all query statements.')),
  ]),
  ClientRequestToken: v.optional(
    v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A unique case-sensitive string used to ensure the request to create the query is idempotent (executes only once). If another <code>CreateNamedQuery</code> request is received, the same response is returned and another query is not created. If a parameter has changed, for example, the <code>QueryString</code>, an error is returned.</p> <important> <p>This token is listed as not required because Amazon Web Services SDKs (for example the Amazon Web Services SDK for Java) auto-generate the token for users. If you are not using the Amazon Web Services SDK or the Amazon Web Services CLI, you must provide this token or the action will fail.</p> </important>',
        ),
      ),
    ]),
  ),
  WorkGroup: v.optional(
    v.intersect([
      WorkGroupNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the workgroup in which the named query is being created.'),
      ),
    ]),
  ),
})

export type CreateNamedQueryInput = v.InferOutput<typeof CreateNamedQueryInputSchema>

export const NotebookIdSchema = v.pipe(
  v.string(),
  v.regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/),
  v.minCodePoints(1),
  v.maxCodePoints(36),
)

export type NotebookId = v.InferOutput<typeof NotebookIdSchema>

export const CreateNotebookOutputSchema = v.partial(
  v.object({
    NotebookId: v.intersect([
      NotebookIdSchema,
      v.pipe(v.any(), v.description('A unique identifier for the notebook.')),
    ]),
  }),
)

export type CreateNotebookOutput = v.InferOutput<typeof CreateNotebookOutputSchema>

export const NotebookNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type NotebookName = v.InferOutput<typeof NotebookNameSchema>

export const ClientRequestTokenSchema = v.pipe(
  v.string(),
  v.regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/),
  v.minCodePoints(1),
  v.maxCodePoints(36),
)

export type ClientRequestToken = v.InferOutput<typeof ClientRequestTokenSchema>

export const CreateNotebookInputSchema = v.object({
  WorkGroup: v.intersect([
    WorkGroupNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the Spark enabled workgroup in which the notebook will be created.',
      ),
    ),
  ]),
  Name: v.intersect([
    NotebookNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the <code>ipynb</code> file to be created in the Spark workgroup, without the <code>.ipynb</code> extension.',
      ),
    ),
  ]),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A unique case-sensitive string used to ensure the request to create the notebook is idempotent (executes only once).</p> <important> <p>This token is listed as not required because Amazon Web Services SDKs (for example the Amazon Web Services SDK for Java) auto-generate the token for you. If you are not using the Amazon Web Services SDK or the Amazon Web Services CLI, you must provide this token or the action will fail.</p> </important>',
        ),
      ),
    ]),
  ),
})

export type CreateNotebookInput = v.InferOutput<typeof CreateNotebookInputSchema>

export const TooManyRequestsExceptionSchema = v.any()

export type TooManyRequestsException = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const CreatePreparedStatementOutputSchema = v.partial(v.object({}))

export type CreatePreparedStatementOutput = v.InferOutput<
  typeof CreatePreparedStatementOutputSchema
>

export const CreatePreparedStatementInputSchema = v.object({
  StatementName: v.intersect([
    StatementNameSchema,
    v.pipe(v.any(), v.description('The name of the prepared statement.')),
  ]),
  WorkGroup: v.intersect([
    WorkGroupNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the workgroup to which the prepared statement belongs.'),
    ),
  ]),
  QueryStatement: v.intersect([
    QueryStringSchema,
    v.pipe(v.any(), v.description('The query string for the prepared statement.')),
  ]),
  Description: v.optional(
    v.intersect([
      DescriptionStringSchema,
      v.pipe(v.any(), v.description('The description of the prepared statement.')),
    ]),
  ),
})

export type CreatePreparedStatementInput = v.InferOutput<typeof CreatePreparedStatementInputSchema>

export const AuthTokenSchema = v.pipe(v.string(), v.maxCodePoints(2048))

export type AuthToken = v.InferOutput<typeof AuthTokenSchema>

export const CreatePresignedNotebookUrlResponseSchema = v.object({
  NotebookUrl: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The URL of the notebook. The URL includes the authentication token and notebook file name and points directly to the opened notebook.',
      ),
    ),
  ]),
  AuthToken: v.intersect([
    AuthTokenSchema,
    v.pipe(v.any(), v.description('The authentication token for the notebook.')),
  ]),
  AuthTokenExpirationTime: v.intersect([
    LongSchema,
    v.pipe(v.any(), v.description('The UTC epoch time when the authentication token expires.')),
  ]),
})

export type CreatePresignedNotebookUrlResponse = v.InferOutput<
  typeof CreatePresignedNotebookUrlResponseSchema
>

export const SessionIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type SessionId = v.InferOutput<typeof SessionIdSchema>

export const CreatePresignedNotebookUrlRequestSchema = v.object({
  SessionId: v.intersect([SessionIdSchema, v.pipe(v.any(), v.description('The session ID.'))]),
})

export type CreatePresignedNotebookUrlRequest = v.InferOutput<
  typeof CreatePresignedNotebookUrlRequestSchema
>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const CreateWorkGroupOutputSchema = v.partial(v.object({}))

export type CreateWorkGroupOutput = v.InferOutput<typeof CreateWorkGroupOutputSchema>

export const BoxedBooleanSchema = v.boolean()

export type BoxedBoolean = v.InferOutput<typeof BoxedBooleanSchema>

export const BytesScannedCutoffValueSchema = v.pipe(v.number(), v.integer(), v.minValue(10000000))

export type BytesScannedCutoffValue = v.InferOutput<typeof BytesScannedCutoffValueSchema>

export const RoleArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:aws[a-z\-]*:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+$/),
  v.minCodePoints(20),
  v.maxCodePoints(2048),
)

export type RoleArn = v.InferOutput<typeof RoleArnSchema>

export const KmsKeySchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:aws[a-z\-]*:kms:([a-z0-9\-]+):\d{12}:key\/?[a-zA-Z_0-9+=,.@\-_\/]+$|^arn:aws[a-z\-]*:kms:([a-z0-9\-]+):\d{12}:alias\/?[a-zA-Z_0-9+=,.@\-_\/]+$|^alias\/[a-zA-Z0-9\/_-]+$|[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type KmsKey = v.InferOutput<typeof KmsKeySchema>

export const CustomerContentEncryptionConfigurationSchema = v.pipe(
  v.object({
    KmsKey: v.intersect([
      KmsKeySchema,
      v.pipe(
        v.any(),
        v.description("The KMS key that is used to encrypt the user's data stores in Athena."),
      ),
    ]),
  }),
  v.description(
    "Specifies the KMS key that is used to encrypt the user's data stores in Athena. This setting does not apply to Athena SQL workgroups.",
  ),
)

export type CustomerContentEncryptionConfiguration = v.InferOutput<
  typeof CustomerContentEncryptionConfigurationSchema
>

export const WorkGroupConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      ResultConfiguration: v.intersect([
        ResultConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration for the workgroup, which includes the location in Amazon S3 where query and calculation results are stored and the encryption option, if any, used for query and calculation results. To run the query, you must specify the query results location using one of the ways: either in the workgroup using this setting, or for individual queries (client-side), using <a>ResultConfiguration$OutputLocation</a>. If none of them is set, Athena issues an error that no output location is provided. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/querying.html">Working with query results, recent queries, and output files</a>.',
          ),
        ),
      ]),
      EnforceWorkGroupConfiguration: v.intersect([
        BoxedBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'If set to "true", the settings for the workgroup override client-side settings. If set to "false", client-side settings are used. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/workgroups-settings-override.html">Workgroup Settings Override Client-Side Settings</a>.',
          ),
        ),
      ]),
      PublishCloudWatchMetricsEnabled: v.intersect([
        BoxedBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates that the Amazon CloudWatch metrics are enabled for the workgroup.',
          ),
        ),
      ]),
      BytesScannedCutoffPerQuery: v.intersect([
        BytesScannedCutoffValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The upper data usage limit (cutoff) for the amount of bytes a single query in a workgroup is allowed to scan.',
          ),
        ),
      ]),
      RequesterPaysEnabled: v.intersect([
        BoxedBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'If set to <code>true</code>, allows members assigned to a workgroup to reference Amazon S3 Requester Pays buckets in queries. If set to <code>false</code>, workgroup members cannot query data from Requester Pays buckets, and queries that retrieve data from Requester Pays buckets cause an error. The default is <code>false</code>. For more information about Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/RequesterPaysBuckets.html">Requester Pays Buckets</a> in the <i>Amazon Simple Storage Service Developer Guide</i>.',
          ),
        ),
      ]),
      EngineVersion: v.intersect([
        EngineVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The engine version that all queries running on the workgroup use. Queries on the <code>AmazonAthenaPreviewFunctionality</code> workgroup run on the preview engine regardless of this setting.',
          ),
        ),
      ]),
      AdditionalConfiguration: v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies a user defined JSON string that is passed to the notebook engine.',
          ),
        ),
      ]),
      ExecutionRole: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description("Role used in a session for accessing the user's resources."),
        ),
      ]),
      CustomerContentEncryptionConfiguration: v.intersect([
        CustomerContentEncryptionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the KMS key that is used to encrypt the user's data stores in Athena. This setting does not apply to Athena SQL workgroups.",
          ),
        ),
      ]),
      EnableMinimumEncryptionConfiguration: v.intersect([
        BoxedBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Enforces a minimal level of encryption for the workgroup for query and calculation results that are written to Amazon S3. When enabled, workgroup users can set encryption only to the minimum level set by the administrator or higher when they submit queries.</p> <p>The <code>EnforceWorkGroupConfiguration</code> setting takes precedence over the <code>EnableMinimumEncryptionConfiguration</code> flag. This means that if <code>EnforceWorkGroupConfiguration</code> is true, the <code>EnableMinimumEncryptionConfiguration</code> flag is ignored, and the workgroup configuration for encryption is used.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The configuration of the workgroup, which includes the location in Amazon S3 where query and calculation results are stored, the encryption option, if any, used for query and calculation results, whether the Amazon CloudWatch Metrics are enabled for the workgroup and whether workgroup settings override query settings, and the data usage limits for the amount of data scanned per query or per workgroup. The workgroup settings override is specified in <code>EnforceWorkGroupConfiguration</code> (true/false) in the <code>WorkGroupConfiguration</code>. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a>. ',
  ),
)

export type WorkGroupConfiguration = v.InferOutput<typeof WorkGroupConfigurationSchema>

export const WorkGroupDescriptionStringSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(1024),
)

export type WorkGroupDescriptionString = v.InferOutput<typeof WorkGroupDescriptionStringSchema>

export const CreateWorkGroupInputSchema = v.object({
  Name: v.intersect([WorkGroupNameSchema, v.pipe(v.any(), v.description('The workgroup name.'))]),
  Configuration: v.optional(
    v.intersect([
      WorkGroupConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          "Contains configuration information for creating an Athena SQL workgroup or Spark enabled Athena workgroup. Athena SQL workgroup configuration includes the location in Amazon S3 where query and calculation results are stored, the encryption configuration, if any, used for encrypting query results, whether the Amazon CloudWatch Metrics are enabled for the workgroup, the limit for the amount of bytes scanned (cutoff) per query, if it is specified, and whether workgroup's settings (specified with <code>EnforceWorkGroupConfiguration</code>) in the <code>WorkGroupConfiguration</code> override client-side settings. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a>.",
        ),
      ),
    ]),
  ),
  Description: v.optional(
    v.intersect([
      WorkGroupDescriptionStringSchema,
      v.pipe(v.any(), v.description('The workgroup description.')),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description('A list of comma separated tags to add to the workgroup that is created.'),
      ),
    ]),
  ),
})

export type CreateWorkGroupInput = v.InferOutput<typeof CreateWorkGroupInputSchema>

export const DeleteCapacityReservationOutputSchema = v.partial(v.object({}))

export type DeleteCapacityReservationOutput = v.InferOutput<
  typeof DeleteCapacityReservationOutputSchema
>

export const DeleteCapacityReservationInputSchema = v.object({
  Name: v.intersect([
    CapacityReservationNameSchema,
    v.pipe(v.any(), v.description('The name of the capacity reservation to delete.')),
  ]),
})

export type DeleteCapacityReservationInput = v.InferOutput<
  typeof DeleteCapacityReservationInputSchema
>

export const DeleteDataCatalogOutputSchema = v.partial(v.object({}))

export type DeleteDataCatalogOutput = v.InferOutput<typeof DeleteDataCatalogOutputSchema>

export const DeleteDataCatalogInputSchema = v.object({
  Name: v.intersect([
    CatalogNameStringSchema,
    v.pipe(v.any(), v.description('The name of the data catalog to delete.')),
  ]),
})

export type DeleteDataCatalogInput = v.InferOutput<typeof DeleteDataCatalogInputSchema>

export const DeleteNamedQueryOutputSchema = v.partial(v.object({}))

export type DeleteNamedQueryOutput = v.InferOutput<typeof DeleteNamedQueryOutputSchema>

export const DeleteNamedQueryInputSchema = v.object({
  NamedQueryId: v.intersect([
    NamedQueryIdSchema,
    v.pipe(v.any(), v.description('The unique ID of the query to delete.')),
  ]),
})

export type DeleteNamedQueryInput = v.InferOutput<typeof DeleteNamedQueryInputSchema>

export const DeleteNotebookOutputSchema = v.partial(v.object({}))

export type DeleteNotebookOutput = v.InferOutput<typeof DeleteNotebookOutputSchema>

export const DeleteNotebookInputSchema = v.object({
  NotebookId: v.intersect([
    NotebookIdSchema,
    v.pipe(v.any(), v.description('The ID of the notebook to delete.')),
  ]),
})

export type DeleteNotebookInput = v.InferOutput<typeof DeleteNotebookInputSchema>

export const DeletePreparedStatementOutputSchema = v.partial(v.object({}))

export type DeletePreparedStatementOutput = v.InferOutput<
  typeof DeletePreparedStatementOutputSchema
>

export const DeletePreparedStatementInputSchema = v.object({
  StatementName: v.intersect([
    StatementNameSchema,
    v.pipe(v.any(), v.description('The name of the prepared statement to delete.')),
  ]),
  WorkGroup: v.intersect([
    WorkGroupNameSchema,
    v.pipe(v.any(), v.description('The workgroup to which the statement to be deleted belongs.')),
  ]),
})

export type DeletePreparedStatementInput = v.InferOutput<typeof DeletePreparedStatementInputSchema>

export const DeleteWorkGroupOutputSchema = v.partial(v.object({}))

export type DeleteWorkGroupOutput = v.InferOutput<typeof DeleteWorkGroupOutputSchema>

export const DeleteWorkGroupInputSchema = v.object({
  WorkGroup: v.intersect([
    WorkGroupNameSchema,
    v.pipe(v.any(), v.description('The unique name of the workgroup to delete.')),
  ]),
  RecursiveDeleteOption: v.optional(
    v.intersect([
      BoxedBooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'The option to delete the workgroup and its contents even if the workgroup contains any named queries, query executions, or notebooks.',
        ),
      ),
    ]),
  ),
})

export type DeleteWorkGroupInput = v.InferOutput<typeof DeleteWorkGroupInputSchema>

export const NotebookTypeSchema = v.literal('IPYNB')

export type NotebookType = v.InferOutput<typeof NotebookTypeSchema>

export const NotebookMetadataSchema = v.pipe(
  v.partial(
    v.object({
      NotebookId: v.intersect([
        NotebookIdSchema,
        v.pipe(v.any(), v.description('The notebook ID.')),
      ]),
      Name: v.intersect([
        NotebookNameSchema,
        v.pipe(v.any(), v.description('The name of the notebook.')),
      ]),
      WorkGroup: v.intersect([
        WorkGroupNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the Spark enabled workgroup to which the notebook belongs.'),
        ),
      ]),
      CreationTime: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The time when the notebook was created.')),
      ]),
      Type: v.intersect([
        NotebookTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of notebook. Currently, the only valid type is <code>IPYNB</code>.',
          ),
        ),
      ]),
      LastModifiedTime: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The time when the notebook was last modified.')),
      ]),
    }),
  ),
  v.description(
    'Contains metadata for notebook, including the notebook name, ID, workgroup, and time created.',
  ),
)

export type NotebookMetadata = v.InferOutput<typeof NotebookMetadataSchema>

export const PayloadSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10485760))

export type Payload = v.InferOutput<typeof PayloadSchema>

export const ExportNotebookOutputSchema = v.partial(
  v.object({
    NotebookMetadata: v.intersect([
      NotebookMetadataSchema,
      v.pipe(
        v.any(),
        v.description(
          'The notebook metadata, including notebook ID, notebook name, and workgroup name.',
        ),
      ),
    ]),
    Payload: v.intersect([
      PayloadSchema,
      v.pipe(v.any(), v.description('The content of the exported notebook.')),
    ]),
  }),
)

export type ExportNotebookOutput = v.InferOutput<typeof ExportNotebookOutputSchema>

export const ExportNotebookInputSchema = v.object({
  NotebookId: v.intersect([
    NotebookIdSchema,
    v.pipe(v.any(), v.description('The ID of the notebook to export.')),
  ]),
})

export type ExportNotebookInput = v.InferOutput<typeof ExportNotebookInputSchema>

export const CalculationExecutionIdSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(36),
)

export type CalculationExecutionId = v.InferOutput<typeof CalculationExecutionIdSchema>

export const S3UriSchema = v.pipe(
  v.string(),
  v.regex(/^(https|s3|S3):\/\/([^\/]+)\/?(.*)$/),
  v.maxCodePoints(1024),
)

export type S3Uri = v.InferOutput<typeof S3UriSchema>

export const CalculationExecutionStateSchema = v.picklist([
  'CREATING',
  'CREATED',
  'QUEUED',
  'RUNNING',
  'CANCELING',
  'CANCELED',
  'COMPLETED',
  'FAILED',
])

export type CalculationExecutionState = v.InferOutput<typeof CalculationExecutionStateSchema>

export const CalculationStatusSchema = v.pipe(
  v.partial(
    v.object({
      SubmissionDateTime: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description('The date and time the calculation was submitted for processing.'),
        ),
      ]),
      CompletionDateTime: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The date and time the calculation completed processing.')),
      ]),
      State: v.intersect([
        CalculationExecutionStateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The state of the calculation execution. A description of each state follows.</p> <p> <code>CREATING</code> - The calculation is in the process of being created.</p> <p> <code>CREATED</code> - The calculation has been created and is ready to run.</p> <p> <code>QUEUED</code> - The calculation has been queued for processing.</p> <p> <code>RUNNING</code> - The calculation is running.</p> <p> <code>CANCELING</code> - A request to cancel the calculation has been received and the system is working to stop it.</p> <p> <code>CANCELED</code> - The calculation is no longer running as the result of a cancel request.</p> <p> <code>COMPLETED</code> - The calculation has completed without error.</p> <p> <code>FAILED</code> - The calculation failed and is no longer running.</p>',
          ),
        ),
      ]),
      StateChangeReason: v.intersect([
        DescriptionStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The reason for the calculation state change (for example, the calculation was canceled because the session was terminated).',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about the status of a notebook calculation.'),
)

export type CalculationStatus = v.InferOutput<typeof CalculationStatusSchema>

export const CalculationStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      DpuExecutionInMillis: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The data processing unit execution time in milliseconds for the calculation.',
          ),
        ),
      ]),
      Progress: v.intersect([
        DescriptionStringSchema,
        v.pipe(v.any(), v.description('The progress of the calculation.')),
      ]),
    }),
  ),
  v.description('Contains statistics for a notebook calculation.'),
)

export type CalculationStatistics = v.InferOutput<typeof CalculationStatisticsSchema>

export const CalculationResultTypeSchema = v.pipe(
  v.string(),
  v.regex(/\w+\/[-+.\w]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type CalculationResultType = v.InferOutput<typeof CalculationResultTypeSchema>

export const CalculationResultSchema = v.pipe(
  v.partial(
    v.object({
      StdOutS3Uri: v.intersect([
        S3UriSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon S3 location of the <code>stdout</code> file for the calculation.',
          ),
        ),
      ]),
      StdErrorS3Uri: v.intersect([
        S3UriSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon S3 location of the <code>stderr</code> error messages file for the calculation.',
          ),
        ),
      ]),
      ResultS3Uri: v.intersect([
        S3UriSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon S3 location of the folder for the calculation results.'),
        ),
      ]),
      ResultType: v.intersect([
        CalculationResultTypeSchema,
        v.pipe(v.any(), v.description('The data format of the calculation result.')),
      ]),
    }),
  ),
  v.description('Contains information about an application-specific calculation result.'),
)

export type CalculationResult = v.InferOutput<typeof CalculationResultSchema>

export const GetCalculationExecutionResponseSchema = v.partial(
  v.object({
    CalculationExecutionId: v.intersect([
      CalculationExecutionIdSchema,
      v.pipe(v.any(), v.description('The calculation execution UUID.')),
    ]),
    SessionId: v.intersect([
      SessionIdSchema,
      v.pipe(v.any(), v.description('The session ID that the calculation ran in.')),
    ]),
    Description: v.intersect([
      DescriptionStringSchema,
      v.pipe(v.any(), v.description('The description of the calculation execution.')),
    ]),
    WorkingDirectory: v.intersect([
      S3UriSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon S3 location in which calculation results are stored.'),
      ),
    ]),
    Status: v.intersect([
      CalculationStatusSchema,
      v.pipe(v.any(), v.description('Contains information about the status of the calculation.')),
    ]),
    Statistics: v.intersect([
      CalculationStatisticsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains information about the data processing unit (DPU) execution time and progress. This field is populated only when statistics are available.',
        ),
      ),
    ]),
    Result: v.intersect([
      CalculationResultSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains result information. This field is populated only if the calculation is completed.',
        ),
      ),
    ]),
  }),
)

export type GetCalculationExecutionResponse = v.InferOutput<
  typeof GetCalculationExecutionResponseSchema
>

export const GetCalculationExecutionRequestSchema = v.object({
  CalculationExecutionId: v.intersect([
    CalculationExecutionIdSchema,
    v.pipe(v.any(), v.description('The calculation execution UUID.')),
  ]),
})

export type GetCalculationExecutionRequest = v.InferOutput<
  typeof GetCalculationExecutionRequestSchema
>

export const CodeBlockSchema = v.pipe(v.string(), v.maxCodePoints(68000))

export type CodeBlock = v.InferOutput<typeof CodeBlockSchema>

export const GetCalculationExecutionCodeResponseSchema = v.partial(
  v.object({
    CodeBlock: v.intersect([
      CodeBlockSchema,
      v.pipe(v.any(), v.description('The unencrypted code that was executed for the calculation.')),
    ]),
  }),
)

export type GetCalculationExecutionCodeResponse = v.InferOutput<
  typeof GetCalculationExecutionCodeResponseSchema
>

export const GetCalculationExecutionCodeRequestSchema = v.object({
  CalculationExecutionId: v.intersect([
    CalculationExecutionIdSchema,
    v.pipe(v.any(), v.description('The calculation execution UUID.')),
  ]),
})

export type GetCalculationExecutionCodeRequest = v.InferOutput<
  typeof GetCalculationExecutionCodeRequestSchema
>

export const GetCalculationExecutionStatusResponseSchema = v.partial(
  v.object({
    Status: v.intersect([
      CalculationStatusSchema,
      v.pipe(
        v.any(),
        v.description('Contains information about the calculation execution status.'),
      ),
    ]),
    Statistics: v.intersect([
      CalculationStatisticsSchema,
      v.pipe(
        v.any(),
        v.description('Contains information about the DPU execution time and progress.'),
      ),
    ]),
  }),
)

export type GetCalculationExecutionStatusResponse = v.InferOutput<
  typeof GetCalculationExecutionStatusResponseSchema
>

export const GetCalculationExecutionStatusRequestSchema = v.object({
  CalculationExecutionId: v.intersect([
    CalculationExecutionIdSchema,
    v.pipe(v.any(), v.description('The calculation execution UUID.')),
  ]),
})

export type GetCalculationExecutionStatusRequest = v.InferOutput<
  typeof GetCalculationExecutionStatusRequestSchema
>

export const WorkGroupNamesListSchema = v.array(WorkGroupNameSchema)

export type WorkGroupNamesList = v.InferOutput<typeof WorkGroupNamesListSchema>

export const CapacityAssignmentSchema = v.pipe(
  v.partial(
    v.object({
      WorkGroupNames: v.intersect([
        WorkGroupNamesListSchema,
        v.pipe(v.any(), v.description('The list of workgroup names for the capacity assignment.')),
      ]),
    }),
  ),
  v.description('A mapping between one or more workgroups and a capacity reservation.'),
)

export type CapacityAssignment = v.InferOutput<typeof CapacityAssignmentSchema>

export const CapacityAssignmentsListSchema = v.array(CapacityAssignmentSchema)

export type CapacityAssignmentsList = v.InferOutput<typeof CapacityAssignmentsListSchema>

export const CapacityAssignmentConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      CapacityReservationName: v.intersect([
        CapacityReservationNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the reservation that the capacity assignment configuration is for.',
          ),
        ),
      ]),
      CapacityAssignments: v.intersect([
        CapacityAssignmentsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of assignments that make up the capacity assignment configuration.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Assigns Athena workgroups (and hence their queries) to capacity reservations. A capacity reservation can have only one capacity assignment configuration, but the capacity assignment configuration can be made up of multiple individual assignments. Each assignment specifies how Athena queries can consume capacity from the capacity reservation that their workgroup is mapped to.',
  ),
)

export type CapacityAssignmentConfiguration = v.InferOutput<
  typeof CapacityAssignmentConfigurationSchema
>

export const GetCapacityAssignmentConfigurationOutputSchema = v.object({
  CapacityAssignmentConfiguration: v.intersect([
    CapacityAssignmentConfigurationSchema,
    v.pipe(
      v.any(),
      v.description(
        'The requested capacity assignment configuration for the specified capacity reservation.',
      ),
    ),
  ]),
})

export type GetCapacityAssignmentConfigurationOutput = v.InferOutput<
  typeof GetCapacityAssignmentConfigurationOutputSchema
>

export const GetCapacityAssignmentConfigurationInputSchema = v.object({
  CapacityReservationName: v.intersect([
    CapacityReservationNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the capacity reservation to retrieve the capacity assignment configuration for.',
      ),
    ),
  ]),
})

export type GetCapacityAssignmentConfigurationInput = v.InferOutput<
  typeof GetCapacityAssignmentConfigurationInputSchema
>

export const CapacityReservationStatusSchema = v.picklist([
  'PENDING',
  'ACTIVE',
  'CANCELLING',
  'CANCELLED',
  'FAILED',
  'UPDATE_PENDING',
])

export type CapacityReservationStatus = v.InferOutput<typeof CapacityReservationStatusSchema>

export const AllocatedDpusIntegerSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type AllocatedDpusInteger = v.InferOutput<typeof AllocatedDpusIntegerSchema>

export const CapacityAllocationStatusSchema = v.picklist(['PENDING', 'SUCCEEDED', 'FAILED'])

export type CapacityAllocationStatus = v.InferOutput<typeof CapacityAllocationStatusSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const CapacityAllocationSchema = v.pipe(
  v.object({
    Status: v.intersect([
      CapacityAllocationStatusSchema,
      v.pipe(v.any(), v.description('The status of the capacity allocation.')),
    ]),
    StatusMessage: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status message of the capacity allocation.')),
      ]),
    ),
    RequestTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time when the capacity allocation was requested.')),
    ]),
    RequestCompletionTime: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time when the capacity allocation request was completed.'),
        ),
      ]),
    ),
  }),
  v.description(
    'Contains the submission time of a single allocation request for a capacity reservation and the most recent status of the attempted allocation.',
  ),
)

export type CapacityAllocation = v.InferOutput<typeof CapacityAllocationSchema>

export const CapacityReservationSchema = v.pipe(
  v.object({
    Name: v.intersect([
      CapacityReservationNameSchema,
      v.pipe(v.any(), v.description('The name of the capacity reservation.')),
    ]),
    Status: v.intersect([
      CapacityReservationStatusSchema,
      v.pipe(v.any(), v.description('The status of the capacity reservation.')),
    ]),
    TargetDpus: v.intersect([
      TargetDpusIntegerSchema,
      v.pipe(v.any(), v.description('The number of data processing units requested.')),
    ]),
    AllocatedDpus: v.intersect([
      AllocatedDpusIntegerSchema,
      v.pipe(v.any(), v.description('The number of data processing units currently allocated.')),
    ]),
    LastAllocation: v.optional(CapacityAllocationSchema),
    LastSuccessfulAllocationTime: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time of the most recent capacity allocation that succeeded.'),
        ),
      ]),
    ),
    CreationTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The time in UTC epoch millis when the capacity reservation was created.'),
      ),
    ]),
  }),
  v.description(
    'A reservation for a specified number of data processing units (DPUs). When a reservation is initially created, it has no DPUs. Athena allocates DPUs until the allocated amount equals the requested amount.',
  ),
)

export type CapacityReservation = v.InferOutput<typeof CapacityReservationSchema>

export const GetCapacityReservationOutputSchema = v.object({
  CapacityReservation: v.intersect([
    CapacityReservationSchema,
    v.pipe(v.any(), v.description('The requested capacity reservation structure.')),
  ]),
})

export type GetCapacityReservationOutput = v.InferOutput<typeof GetCapacityReservationOutputSchema>

export const GetCapacityReservationInputSchema = v.object({
  Name: v.intersect([
    CapacityReservationNameSchema,
    v.pipe(v.any(), v.description('The name of the capacity reservation.')),
  ]),
})

export type GetCapacityReservationInput = v.InferOutput<typeof GetCapacityReservationInputSchema>

export const DataCatalogSchema = v.pipe(
  v.object({
    Name: v.intersect([
      CatalogNameStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the data catalog. The catalog name must be unique for the Amazon Web Services account and can use a maximum of 127 alphanumeric, underscore, at sign, or hyphen characters. The remainder of the length constraint of 256 is reserved for use by Athena.',
        ),
      ),
    ]),
    Description: v.optional(
      v.intersect([
        DescriptionStringSchema,
        v.pipe(v.any(), v.description('An optional description of the data catalog.')),
      ]),
    ),
    Type: v.intersect([
      DataCatalogTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of data catalog to create: <code>LAMBDA</code> for a federated catalog, <code>HIVE</code> for an external hive metastore, or <code>GLUE</code> for an Glue Data Catalog.',
        ),
      ),
    ]),
    Parameters: v.optional(
      v.intersect([
        ParametersMapSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the Lambda function or functions to use for the data catalog. This is a mapping whose values depend on the catalog type. </p> <ul> <li> <p>For the <code>HIVE</code> data catalog type, use the following syntax. The <code>metadata-function</code> parameter is required. <code>The sdk-version</code> parameter is optional and defaults to the currently supported version.</p> <p> <code>metadata-function=<i>lambda_arn</i>, sdk-version=<i>version_number</i> </code> </p> </li> <li> <p>For the <code>LAMBDA</code> data catalog type, use one of the following sets of required parameters, but not both.</p> <ul> <li> <p>If you have one Lambda function that processes metadata and another for reading the actual data, use the following syntax. Both parameters are required.</p> <p> <code>metadata-function=<i>lambda_arn</i>, record-function=<i>lambda_arn</i> </code> </p> </li> <li> <p> If you have a composite Lambda function that processes both metadata and data, use the following syntax to specify your Lambda function.</p> <p> <code>function=<i>lambda_arn</i> </code> </p> </li> </ul> </li> <li> <p>The <code>GLUE</code> type takes a catalog ID parameter and is required. The <code> <i>catalog_id</i> </code> is the account ID of the Amazon Web Services account to which the Glue catalog belongs.</p> <p> <code>catalog-id=<i>catalog_id</i> </code> </p> <ul> <li> <p>The <code>GLUE</code> data catalog type also applies to the default <code>AwsDataCatalog</code> that already exists in your account, of which you can have only one and cannot modify.</p> </li> <li> <p>Queries that specify a Glue Data Catalog other than the default <code>AwsDataCatalog</code> must be run on Athena engine version 2.</p> </li> </ul> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Contains information about a data catalog in an Amazon Web Services account.</p> <note> <p>In the Athena console, data catalogs are listed as "data sources" on the <b>Data sources</b> page under the <b>Data source name</b> column.</p> </note>',
  ),
)

export type DataCatalog = v.InferOutput<typeof DataCatalogSchema>

export const GetDataCatalogOutputSchema = v.partial(
  v.object({
    DataCatalog: v.intersect([
      DataCatalogSchema,
      v.pipe(v.any(), v.description('The data catalog returned.')),
    ]),
  }),
)

export type GetDataCatalogOutput = v.InferOutput<typeof GetDataCatalogOutputSchema>

export const GetDataCatalogInputSchema = v.object({
  Name: v.intersect([
    CatalogNameStringSchema,
    v.pipe(v.any(), v.description('The name of the data catalog to return.')),
  ]),
})

export type GetDataCatalogInput = v.InferOutput<typeof GetDataCatalogInputSchema>

export const DatabaseSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name of the database.')),
    ]),
    Description: v.optional(
      v.intersect([
        DescriptionStringSchema,
        v.pipe(v.any(), v.description('An optional description of the database.')),
      ]),
    ),
    Parameters: v.optional(
      v.intersect([
        ParametersMapSchema,
        v.pipe(v.any(), v.description('A set of custom key/value pairs.')),
      ]),
    ),
  }),
  v.description('Contains metadata information for a database in a data catalog.'),
)

export type Database = v.InferOutput<typeof DatabaseSchema>

export const GetDatabaseOutputSchema = v.partial(
  v.object({
    Database: v.intersect([
      DatabaseSchema,
      v.pipe(v.any(), v.description('The database returned.')),
    ]),
  }),
)

export type GetDatabaseOutput = v.InferOutput<typeof GetDatabaseOutputSchema>

export const GetDatabaseInputSchema = v.object({
  CatalogName: v.intersect([
    CatalogNameStringSchema,
    v.pipe(
      v.any(),
      v.description('The name of the data catalog that contains the database to return.'),
    ),
  ]),
  DatabaseName: v.intersect([
    NameStringSchema,
    v.pipe(v.any(), v.description('The name of the database to return.')),
  ]),
})

export type GetDatabaseInput = v.InferOutput<typeof GetDatabaseInputSchema>

export const MetadataExceptionSchema = v.any()

export type MetadataException = v.InferOutput<typeof MetadataExceptionSchema>

export const GetNamedQueryOutputSchema = v.partial(
  v.object({
    NamedQuery: v.intersect([
      NamedQuerySchema,
      v.pipe(v.any(), v.description('Information about the query.')),
    ]),
  }),
)

export type GetNamedQueryOutput = v.InferOutput<typeof GetNamedQueryOutputSchema>

export const GetNamedQueryInputSchema = v.object({
  NamedQueryId: v.intersect([
    NamedQueryIdSchema,
    v.pipe(
      v.any(),
      v.description('The unique ID of the query. Use <a>ListNamedQueries</a> to get query IDs.'),
    ),
  ]),
})

export type GetNamedQueryInput = v.InferOutput<typeof GetNamedQueryInputSchema>

export const GetNotebookMetadataOutputSchema = v.partial(
  v.object({
    NotebookMetadata: v.intersect([
      NotebookMetadataSchema,
      v.pipe(
        v.any(),
        v.description('The metadata that is returned for the specified notebook ID.'),
      ),
    ]),
  }),
)

export type GetNotebookMetadataOutput = v.InferOutput<typeof GetNotebookMetadataOutputSchema>

export const GetNotebookMetadataInputSchema = v.object({
  NotebookId: v.intersect([
    NotebookIdSchema,
    v.pipe(v.any(), v.description('The ID of the notebook whose metadata is to be retrieved.')),
  ]),
})

export type GetNotebookMetadataInput = v.InferOutput<typeof GetNotebookMetadataInputSchema>

export const GetPreparedStatementOutputSchema = v.partial(
  v.object({
    PreparedStatement: v.intersect([
      PreparedStatementSchema,
      v.pipe(v.any(), v.description('The name of the prepared statement that was retrieved.')),
    ]),
  }),
)

export type GetPreparedStatementOutput = v.InferOutput<typeof GetPreparedStatementOutputSchema>

export const GetPreparedStatementInputSchema = v.object({
  StatementName: v.intersect([
    StatementNameSchema,
    v.pipe(v.any(), v.description('The name of the prepared statement to retrieve.')),
  ]),
  WorkGroup: v.intersect([
    WorkGroupNameSchema,
    v.pipe(v.any(), v.description('The workgroup to which the statement to be retrieved belongs.')),
  ]),
})

export type GetPreparedStatementInput = v.InferOutput<typeof GetPreparedStatementInputSchema>

export const GetQueryExecutionOutputSchema = v.partial(
  v.object({
    QueryExecution: v.intersect([
      QueryExecutionSchema,
      v.pipe(v.any(), v.description('Information about the query execution.')),
    ]),
  }),
)

export type GetQueryExecutionOutput = v.InferOutput<typeof GetQueryExecutionOutputSchema>

export const GetQueryExecutionInputSchema = v.object({
  QueryExecutionId: v.intersect([
    QueryExecutionIdSchema,
    v.pipe(v.any(), v.description('The unique ID of the query execution.')),
  ]),
})

export type GetQueryExecutionInput = v.InferOutput<typeof GetQueryExecutionInputSchema>

export const DatumStringSchema = v.string()

export type DatumString = v.InferOutput<typeof DatumStringSchema>

export const DatumSchema = v.pipe(
  v.partial(
    v.object({
      VarCharValue: v.intersect([
        DatumStringSchema,
        v.pipe(v.any(), v.description('The value of the datum.')),
      ]),
    }),
  ),
  v.description('A piece of data (a field in the table).'),
)

export type Datum = v.InferOutput<typeof DatumSchema>

export const DatumListSchema = v.array(DatumSchema)

export type DatumList = v.InferOutput<typeof DatumListSchema>

export const RowSchema = v.pipe(
  v.partial(
    v.object({
      Data: v.intersect([
        DatumListSchema,
        v.pipe(v.any(), v.description('The data that populates a row in a query result table.')),
      ]),
    }),
  ),
  v.description('The rows that make up a query result table.'),
)

export type Row = v.InferOutput<typeof RowSchema>

export const RowListSchema = v.array(RowSchema)

export type RowList = v.InferOutput<typeof RowListSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const ColumnNullableSchema = v.picklist(['NOT_NULL', 'NULLABLE', 'UNKNOWN'])

export type ColumnNullable = v.InferOutput<typeof ColumnNullableSchema>

export const ColumnInfoSchema = v.pipe(
  v.object({
    CatalogName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The catalog to which the query results belong.')),
      ]),
    ),
    SchemaName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The schema name (database name) to which the query results belong.'),
        ),
      ]),
    ),
    TableName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The table name for the query results.')),
      ]),
    ),
    Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the column.'))]),
    Label: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('A column label.'))]),
    ),
    Type: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The data type of the column.')),
    ]),
    Precision: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'For <code>DECIMAL</code> data types, specifies the total number of digits, up to 38. For performance reasons, we recommend up to 18 digits.',
          ),
        ),
      ]),
    ),
    Scale: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'For <code>DECIMAL</code> data types, specifies the total number of digits in the fractional part of the value. Defaults to 0.',
          ),
        ),
      ]),
    ),
    Nullable: v.optional(
      v.intersect([
        ColumnNullableSchema,
        v.pipe(v.any(), v.description("Indicates the column's nullable status.")),
      ]),
    ),
    CaseSensitive: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether values in the column are case-sensitive.'),
        ),
      ]),
    ),
  }),
  v.description('Information about the columns in a query execution result.'),
)

export type ColumnInfo = v.InferOutput<typeof ColumnInfoSchema>

export const ColumnInfoListSchema = v.array(ColumnInfoSchema)

export type ColumnInfoList = v.InferOutput<typeof ColumnInfoListSchema>

export const ResultSetMetadataSchema = v.pipe(
  v.partial(
    v.object({
      ColumnInfo: v.intersect([
        ColumnInfoListSchema,
        v.pipe(
          v.any(),
          v.description('Information about the columns returned in a query result metadata.'),
        ),
      ]),
    }),
  ),
  v.description(
    'The metadata that describes the column structure and data types of a table of query results. To return a <code>ResultSetMetadata</code> object, use <a>GetQueryResults</a>.',
  ),
)

export type ResultSetMetadata = v.InferOutput<typeof ResultSetMetadataSchema>

export const ResultSetSchema = v.pipe(
  v.partial(
    v.object({
      Rows: v.intersect([RowListSchema, v.pipe(v.any(), v.description('The rows in the table.'))]),
      ResultSetMetadata: v.intersect([
        ResultSetMetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            'The metadata that describes the column structure and data types of a table of query results.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The metadata and rows that make up a query result set. The metadata describes the column structure and data types. To return a <code>ResultSet</code> object, use <a>GetQueryResults</a>.',
  ),
)

export type ResultSet = v.InferOutput<typeof ResultSetSchema>

export const TokenSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type Token = v.InferOutput<typeof TokenSchema>

export const GetQueryResultsOutputSchema = v.partial(
  v.object({
    UpdateCount: v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of rows inserted with a <code>CREATE TABLE AS SELECT</code> statement. ',
        ),
      ),
    ]),
    ResultSet: v.intersect([
      ResultSetSchema,
      v.pipe(v.any(), v.description('The results of the query execution.')),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        ),
      ),
    ]),
  }),
)

export type GetQueryResultsOutput = v.InferOutput<typeof GetQueryResultsOutputSchema>

export const MaxQueryResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(1000),
)

export type MaxQueryResults = v.InferOutput<typeof MaxQueryResultsSchema>

export const GetQueryResultsInputSchema = v.object({
  QueryExecutionId: v.intersect([
    QueryExecutionIdSchema,
    v.pipe(v.any(), v.description('The unique ID of the query execution.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxQueryResultsSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of results (rows) to return in this request.'),
      ),
    ]),
  ),
})

export type GetQueryResultsInput = v.InferOutput<typeof GetQueryResultsInputSchema>

export const QueryRuntimeStatisticsTimelineSchema = v.pipe(
  v.partial(
    v.object({
      QueryQueueTimeInMillis: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of milliseconds that the query was in your query queue waiting for resources. Note that if transient errors occur, Athena might automatically add the query back to the queue.',
          ),
        ),
      ]),
      QueryPlanningTimeInMillis: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of milliseconds that Athena took to plan the query processing flow. This includes the time spent retrieving table partitions from the data source. Note that because the query engine performs the query planning, query planning time is a subset of engine processing time.',
          ),
        ),
      ]),
      EngineExecutionTimeInMillis: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description('The number of milliseconds that the query took to execute.'),
        ),
      ]),
      ServiceProcessingTimeInMillis: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of milliseconds that Athena took to finalize and publish the query results after the query engine finished running the query.',
          ),
        ),
      ]),
      TotalExecutionTimeInMillis: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description('The number of milliseconds that Athena took to run the query.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Timeline statistics such as query queue time, planning time, execution time, service processing time, and total execution time.',
  ),
)

export type QueryRuntimeStatisticsTimeline = v.InferOutput<
  typeof QueryRuntimeStatisticsTimelineSchema
>

export const QueryRuntimeStatisticsRowsSchema = v.pipe(
  v.partial(
    v.object({
      InputRows: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The number of rows read to execute the query.')),
      ]),
      InputBytes: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The number of bytes read to execute the query.')),
      ]),
      OutputBytes: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The number of bytes returned by the query.')),
      ]),
      OutputRows: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The number of rows returned by the query.')),
      ]),
    }),
  ),
  v.description(
    'Statistics such as input rows and bytes read by the query, rows and bytes output by the query, and the number of rows written by the query.',
  ),
)

export type QueryRuntimeStatisticsRows = v.InferOutput<typeof QueryRuntimeStatisticsRowsSchema>

export const StringListSchema = v.array(StringSchema)

export type StringList = v.InferOutput<typeof StringListSchema>

type QueryStagePlanNodeType = {
  Name?: (v.InferOutput<typeof StringSchema> & { [key: string]: unknown }) | undefined
  Identifier?: (v.InferOutput<typeof StringSchema> & { [key: string]: unknown }) | undefined
  Children?:
    | (v.InferOutput<typeof QueryStagePlanNodesSchema> & { [key: string]: unknown })
    | undefined
  RemoteSources?: (v.InferOutput<typeof StringListSchema> & { [key: string]: unknown }) | undefined
}

export const QueryStagePlanNodeSchema: v.GenericSchema<QueryStagePlanNodeType> = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Name of the query stage plan that describes the operation this stage is performing as part of query execution.',
          ),
        ),
      ]),
      Identifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the operation this query stage plan node is performing.',
          ),
        ),
      ]),
      Children: v.intersect([
        v.lazy(() => QueryStagePlanNodesSchema),
        v.pipe(
          v.any(),
          v.description(
            'Stage plan information such as name, identifier, sub plans, and remote sources of child plan nodes/',
          ),
        ),
      ]),
      RemoteSources: v.intersect([
        StringListSchema,
        v.pipe(v.any(), v.description('Source plan node IDs.')),
      ]),
    }),
  ),
  v.description('Stage plan information such as name, identifier, sub plans, and remote sources.'),
)

export type QueryStagePlanNode = v.InferOutput<typeof QueryStagePlanNodeSchema>

type QueryStagePlanNodesType = v.InferOutput<typeof QueryStagePlanNodeSchema>[]

export const QueryStagePlanNodesSchema: v.GenericSchema<QueryStagePlanNodesType> = v.array(
  v.lazy(() => QueryStagePlanNodeSchema),
)

export type QueryStagePlanNodes = v.InferOutput<typeof QueryStagePlanNodesSchema>

type QueryStageType = {
  StageId?: (v.InferOutput<typeof LongSchema> & { [key: string]: unknown }) | undefined
  State?: (v.InferOutput<typeof StringSchema> & { [key: string]: unknown }) | undefined
  OutputBytes?: (v.InferOutput<typeof LongSchema> & { [key: string]: unknown }) | undefined
  OutputRows?: (v.InferOutput<typeof LongSchema> & { [key: string]: unknown }) | undefined
  InputBytes?: (v.InferOutput<typeof LongSchema> & { [key: string]: unknown }) | undefined
  InputRows?: (v.InferOutput<typeof LongSchema> & { [key: string]: unknown }) | undefined
  ExecutionTime?: (v.InferOutput<typeof LongSchema> & { [key: string]: unknown }) | undefined
  QueryStagePlan?:
    | (v.InferOutput<typeof QueryStagePlanNodeSchema> & { [key: string]: unknown })
    | undefined
  SubStages?: (v.InferOutput<typeof QueryStagesSchema> & { [key: string]: unknown }) | undefined
}

export const QueryStageSchema: v.GenericSchema<QueryStageType> = v.pipe(
  v.partial(
    v.object({
      StageId: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The identifier for a stage.')),
      ]),
      State: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('State of the stage after query execution.')),
      ]),
      OutputBytes: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description('The number of bytes output from the stage after execution.'),
        ),
      ]),
      OutputRows: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The number of rows output from the stage after execution.')),
      ]),
      InputBytes: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The number of bytes input into the stage for execution.')),
      ]),
      InputRows: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The number of rows input into the stage for execution.')),
      ]),
      ExecutionTime: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('Time taken to execute this stage.')),
      ]),
      QueryStagePlan: v.intersect([
        QueryStagePlanNodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Stage plan information such as name, identifier, sub plans, and source stages.',
          ),
        ),
      ]),
      SubStages: v.intersect([
        v.lazy(() => QueryStagesSchema),
        v.pipe(
          v.any(),
          v.description('List of sub query stages that form this stage execution plan.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Stage statistics such as input and output rows and bytes, execution time and stage state. This information also includes substages and the query stage plan.',
  ),
)

export type QueryStage = v.InferOutput<typeof QueryStageSchema>

type QueryStagesType = v.InferOutput<typeof QueryStageSchema>[]

export const QueryStagesSchema: v.GenericSchema<QueryStagesType> = v.array(
  v.lazy(() => QueryStageSchema),
)

export type QueryStages = v.InferOutput<typeof QueryStagesSchema>

export const QueryRuntimeStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      Timeline: QueryRuntimeStatisticsTimelineSchema,
      Rows: QueryRuntimeStatisticsRowsSchema,
      OutputStage: v.intersect([
        QueryStageSchema,
        v.pipe(
          v.any(),
          v.description(
            'Stage statistics such as input and output rows and bytes, execution time, and stage state. This information also includes substages and the query stage plan.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The query execution timeline, statistics on input and output rows and bytes, and the different query stages that form the query execution plan.',
  ),
)

export type QueryRuntimeStatistics = v.InferOutput<typeof QueryRuntimeStatisticsSchema>

export const GetQueryRuntimeStatisticsOutputSchema = v.partial(
  v.object({
    QueryRuntimeStatistics: v.intersect([
      QueryRuntimeStatisticsSchema,
      v.pipe(v.any(), v.description('Runtime statistics about the query execution.')),
    ]),
  }),
)

export type GetQueryRuntimeStatisticsOutput = v.InferOutput<
  typeof GetQueryRuntimeStatisticsOutputSchema
>

export const GetQueryRuntimeStatisticsInputSchema = v.object({
  QueryExecutionId: v.intersect([
    QueryExecutionIdSchema,
    v.pipe(v.any(), v.description('The unique ID of the query execution.')),
  ]),
})

export type GetQueryRuntimeStatisticsInput = v.InferOutput<
  typeof GetQueryRuntimeStatisticsInputSchema
>

export const CoordinatorDpuSizeSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(1),
)

export type CoordinatorDpuSize = v.InferOutput<typeof CoordinatorDpuSizeSchema>

export const MaxConcurrentDpusSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(2),
  v.maxValue(5000),
)

export type MaxConcurrentDpus = v.InferOutput<typeof MaxConcurrentDpusSchema>

export const DefaultExecutorDpuSizeSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(1),
)

export type DefaultExecutorDpuSize = v.InferOutput<typeof DefaultExecutorDpuSizeSchema>

export const EngineConfigurationSchema = v.pipe(
  v.object({
    CoordinatorDpuSize: v.optional(
      v.intersect([
        CoordinatorDpuSizeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of DPUs to use for the coordinator. A coordinator is a special executor that orchestrates processing work and manages other executors in a notebook session. The default is 1.',
          ),
        ),
      ]),
    ),
    MaxConcurrentDpus: v.intersect([
      MaxConcurrentDpusSchema,
      v.pipe(v.any(), v.description('The maximum number of DPUs that can run concurrently.')),
    ]),
    DefaultExecutorDpuSize: v.optional(
      v.intersect([
        DefaultExecutorDpuSizeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default number of DPUs to use for executors. An executor is the smallest unit of compute that a notebook session can request from Athena. The default is 1.',
          ),
        ),
      ]),
    ),
    AdditionalConfigs: v.optional(
      v.intersect([
        ParametersMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains additional notebook engine <code>MAP&lt;string, string&gt;</code> parameter mappings in the form of key-value pairs. To specify an Athena notebook that the Jupyter server will download and serve, specify a value for the <a>StartSessionRequest$NotebookVersion</a> field, and then add a key named <code>NotebookId</code> to <code>AdditionalConfigs</code> that has the value of the Athena notebook ID.',
          ),
        ),
      ]),
    ),
    SparkProperties: v.optional(
      v.intersect([
        ParametersMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies custom jar files and Spark properties for use cases like cluster encryption, table formats, and general Spark tuning.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Contains data processing unit (DPU) configuration settings and parameter mappings for a notebook engine.',
  ),
)

export type EngineConfiguration = v.InferOutput<typeof EngineConfigurationSchema>

export const SessionConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      ExecutionRole: v.intersect([
        RoleArnSchema,
        v.pipe(v.any(), v.description('The ARN of the execution role used for the session.')),
      ]),
      WorkingDirectory: v.intersect([
        ResultOutputLocationSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon S3 location that stores information for the notebook.'),
        ),
      ]),
      IdleTimeoutSeconds: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The idle timeout in seconds for the session.')),
      ]),
      EncryptionConfiguration: EncryptionConfigurationSchema,
    }),
  ),
  v.description('Contains session configuration information.'),
)

export type SessionConfiguration = v.InferOutput<typeof SessionConfigurationSchema>

export const SessionStateSchema = v.picklist([
  'CREATING',
  'CREATED',
  'IDLE',
  'BUSY',
  'TERMINATING',
  'TERMINATED',
  'DEGRADED',
  'FAILED',
])

export type SessionState = v.InferOutput<typeof SessionStateSchema>

export const SessionStatusSchema = v.pipe(
  v.partial(
    v.object({
      StartDateTime: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The date and time that the session started.')),
      ]),
      LastModifiedDateTime: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description('The most recent date and time that the session was modified.'),
        ),
      ]),
      EndDateTime: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The date and time that the session ended.')),
      ]),
      IdleSinceDateTime: v.intersect([
        DateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time starting at which the session became idle. Can be empty if the session is not currently idle.',
          ),
        ),
      ]),
      State: v.intersect([
        SessionStateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The state of the session. A description of each state follows.</p> <p> <code>CREATING</code> - The session is being started, including acquiring resources.</p> <p> <code>CREATED</code> - The session has been started.</p> <p> <code>IDLE</code> - The session is able to accept a calculation.</p> <p> <code>BUSY</code> - The session is processing another task and is unable to accept a calculation.</p> <p> <code>TERMINATING</code> - The session is in the process of shutting down.</p> <p> <code>TERMINATED</code> - The session and its resources are no longer running.</p> <p> <code>DEGRADED</code> - The session has no healthy coordinators.</p> <p> <code>FAILED</code> - Due to a failure, the session and its resources are no longer running.</p>',
          ),
        ),
      ]),
      StateChangeReason: v.intersect([
        DescriptionStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The reason for the session state change (for example, canceled because the session was terminated).',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about the status of a session.'),
)

export type SessionStatus = v.InferOutput<typeof SessionStatusSchema>

export const SessionStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      DpuExecutionInMillis: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description('The data processing unit execution time for a session in milliseconds.'),
        ),
      ]),
    }),
  ),
  v.description('Contains statistics for a session.'),
)

export type SessionStatistics = v.InferOutput<typeof SessionStatisticsSchema>

export const GetSessionResponseSchema = v.partial(
  v.object({
    SessionId: v.intersect([SessionIdSchema, v.pipe(v.any(), v.description('The session ID.'))]),
    Description: v.intersect([
      DescriptionStringSchema,
      v.pipe(v.any(), v.description('The session description.')),
    ]),
    WorkGroup: v.intersect([
      WorkGroupNameSchema,
      v.pipe(v.any(), v.description('The workgroup to which the session belongs.')),
    ]),
    EngineVersion: v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The engine version used by the session (for example, <code>PySpark engine version 3</code>). You can get a list of engine versions by calling <a>ListEngineVersions</a>.',
        ),
      ),
    ]),
    EngineConfiguration: v.intersect([
      EngineConfigurationSchema,
      v.pipe(v.any(), v.description('Contains engine configuration information like DPU usage.')),
    ]),
    NotebookVersion: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The notebook version.')),
    ]),
    SessionConfiguration: v.intersect([
      SessionConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('Contains the workgroup configuration information used by the session.'),
      ),
    ]),
    Status: v.intersect([
      SessionStatusSchema,
      v.pipe(v.any(), v.description('Contains information about the status of the session.')),
    ]),
    Statistics: v.intersect([
      SessionStatisticsSchema,
      v.pipe(v.any(), v.description('Contains the DPU execution time.')),
    ]),
  }),
)

export type GetSessionResponse = v.InferOutput<typeof GetSessionResponseSchema>

export const GetSessionRequestSchema = v.object({
  SessionId: v.intersect([SessionIdSchema, v.pipe(v.any(), v.description('The session ID.'))]),
})

export type GetSessionRequest = v.InferOutput<typeof GetSessionRequestSchema>

export const GetSessionStatusResponseSchema = v.partial(
  v.object({
    SessionId: v.intersect([SessionIdSchema, v.pipe(v.any(), v.description('The session ID.'))]),
    Status: v.intersect([
      SessionStatusSchema,
      v.pipe(v.any(), v.description('Contains information about the status of the session.')),
    ]),
  }),
)

export type GetSessionStatusResponse = v.InferOutput<typeof GetSessionStatusResponseSchema>

export const GetSessionStatusRequestSchema = v.object({
  SessionId: v.intersect([SessionIdSchema, v.pipe(v.any(), v.description('The session ID.'))]),
})

export type GetSessionStatusRequest = v.InferOutput<typeof GetSessionStatusRequestSchema>

export const TableTypeStringSchema = v.pipe(v.string(), v.maxCodePoints(255))

export type TableTypeString = v.InferOutput<typeof TableTypeStringSchema>

export const TypeStringSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4096))

export type TypeString = v.InferOutput<typeof TypeStringSchema>

export const CommentStringSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))

export type CommentString = v.InferOutput<typeof CommentStringSchema>

export const ColumnSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameStringSchema,
      v.pipe(v.any(), v.description('The name of the column.')),
    ]),
    Type: v.optional(
      v.intersect([
        TypeStringSchema,
        v.pipe(v.any(), v.description('The data type of the column.')),
      ]),
    ),
    Comment: v.optional(
      v.intersect([
        CommentStringSchema,
        v.pipe(v.any(), v.description('Optional information about the column.')),
      ]),
    ),
  }),
  v.description('Contains metadata for a column in a table.'),
)

export type Column = v.InferOutput<typeof ColumnSchema>

export const ColumnListSchema = v.array(ColumnSchema)

export type ColumnList = v.InferOutput<typeof ColumnListSchema>

export const TableMetadataSchema = v.pipe(
  v.object({
    Name: v.intersect([NameStringSchema, v.pipe(v.any(), v.description('The name of the table.'))]),
    CreateTime: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time that the table was created.')),
      ]),
    ),
    LastAccessTime: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The last time the table was accessed.')),
      ]),
    ),
    TableType: v.optional(
      v.intersect([
        TableTypeStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of table. In Athena, only <code>EXTERNAL_TABLE</code> is supported.',
          ),
        ),
      ]),
    ),
    Columns: v.optional(
      v.intersect([
        ColumnListSchema,
        v.pipe(v.any(), v.description('A list of the columns in the table.')),
      ]),
    ),
    PartitionKeys: v.optional(
      v.intersect([
        ColumnListSchema,
        v.pipe(v.any(), v.description('A list of the partition keys in the table.')),
      ]),
    ),
    Parameters: v.optional(
      v.intersect([
        ParametersMapSchema,
        v.pipe(v.any(), v.description('A set of custom key/value pairs for table properties.')),
      ]),
    ),
  }),
  v.description('Contains metadata for a table.'),
)

export type TableMetadata = v.InferOutput<typeof TableMetadataSchema>

export const GetTableMetadataOutputSchema = v.partial(
  v.object({
    TableMetadata: v.intersect([
      TableMetadataSchema,
      v.pipe(v.any(), v.description('An object that contains table metadata.')),
    ]),
  }),
)

export type GetTableMetadataOutput = v.InferOutput<typeof GetTableMetadataOutputSchema>

export const GetTableMetadataInputSchema = v.object({
  CatalogName: v.intersect([
    CatalogNameStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the data catalog that contains the database and table metadata to return.',
      ),
    ),
  ]),
  DatabaseName: v.intersect([
    NameStringSchema,
    v.pipe(
      v.any(),
      v.description('The name of the database that contains the table metadata to return.'),
    ),
  ]),
  TableName: v.intersect([
    NameStringSchema,
    v.pipe(v.any(), v.description('The name of the table for which metadata is returned.')),
  ]),
})

export type GetTableMetadataInput = v.InferOutput<typeof GetTableMetadataInputSchema>

export const WorkGroupStateSchema = v.picklist(['ENABLED', 'DISABLED'])

export type WorkGroupState = v.InferOutput<typeof WorkGroupStateSchema>

export const WorkGroupSchema = v.pipe(
  v.object({
    Name: v.intersect([WorkGroupNameSchema, v.pipe(v.any(), v.description('The workgroup name.'))]),
    State: v.optional(
      v.intersect([
        WorkGroupStateSchema,
        v.pipe(v.any(), v.description('The state of the workgroup: ENABLED or DISABLED.')),
      ]),
    ),
    Configuration: v.optional(
      v.intersect([
        WorkGroupConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration of the workgroup, which includes the location in Amazon S3 where query and calculation results are stored, the encryption configuration, if any, used for query and calculation results; whether the Amazon CloudWatch Metrics are enabled for the workgroup; whether workgroup settings override client-side settings; and the data usage limits for the amount of data scanned per query or per workgroup. The workgroup settings override is specified in <code>EnforceWorkGroupConfiguration</code> (true/false) in the <code>WorkGroupConfiguration</code>. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a>.',
          ),
        ),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        WorkGroupDescriptionStringSchema,
        v.pipe(v.any(), v.description('The workgroup description.')),
      ]),
    ),
    CreationTime: v.optional(
      v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The date and time the workgroup was created.')),
      ]),
    ),
  }),
  v.description(
    'A workgroup, which contains a name, description, creation time, state, and other configuration, listed under <a>WorkGroup$Configuration</a>. Each workgroup enables you to isolate queries for you or your group of users from other queries in the same account, to configure the query results location and the encryption configuration (known as workgroup settings), to enable sending query metrics to Amazon CloudWatch, and to establish per-query data usage control limits for all queries in a workgroup. The workgroup settings override is specified in <code>EnforceWorkGroupConfiguration</code> (true/false) in the <code>WorkGroupConfiguration</code>. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a>.',
  ),
)

export type WorkGroup = v.InferOutput<typeof WorkGroupSchema>

export const GetWorkGroupOutputSchema = v.partial(
  v.object({
    WorkGroup: v.intersect([
      WorkGroupSchema,
      v.pipe(v.any(), v.description('Information about the workgroup.')),
    ]),
  }),
)

export type GetWorkGroupOutput = v.InferOutput<typeof GetWorkGroupOutputSchema>

export const GetWorkGroupInputSchema = v.object({
  WorkGroup: v.intersect([
    WorkGroupNameSchema,
    v.pipe(v.any(), v.description('The name of the workgroup.')),
  ]),
})

export type GetWorkGroupInput = v.InferOutput<typeof GetWorkGroupInputSchema>

export const ImportNotebookOutputSchema = v.partial(
  v.object({
    NotebookId: v.intersect([
      NotebookIdSchema,
      v.pipe(v.any(), v.description('The ID assigned to the imported notebook.')),
    ]),
  }),
)

export type ImportNotebookOutput = v.InferOutput<typeof ImportNotebookOutputSchema>

export const ImportNotebookInputSchema = v.object({
  WorkGroup: v.intersect([
    WorkGroupNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the Spark enabled workgroup to import the notebook to.'),
    ),
  ]),
  Name: v.intersect([
    NotebookNameSchema,
    v.pipe(v.any(), v.description('The name of the notebook to import.')),
  ]),
  Payload: v.intersect([
    PayloadSchema,
    v.pipe(v.any(), v.description('The notebook content to be imported.')),
  ]),
  Type: v.intersect([
    NotebookTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The notebook content type. Currently, the only valid type is <code>IPYNB</code>.',
      ),
    ),
  ]),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A unique case-sensitive string used to ensure the request to import the notebook is idempotent (executes only once).</p> <important> <p>This token is listed as not required because Amazon Web Services SDKs (for example the Amazon Web Services SDK for Java) auto-generate the token for you. If you are not using the Amazon Web Services SDK or the Amazon Web Services CLI, you must provide this token or the action will fail.</p> </important>',
        ),
      ),
    ]),
  ),
})

export type ImportNotebookInput = v.InferOutput<typeof ImportNotebookInputSchema>

export const SupportedDPUSizeListSchema = v.array(IntegerSchema)

export type SupportedDPUSizeList = v.InferOutput<typeof SupportedDPUSizeListSchema>

export const ApplicationDPUSizesSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationRuntimeId: v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the supported application runtime (for example, <code>Athena notebook version 1</code>).',
          ),
        ),
      ]),
      SupportedDPUSizes: v.intersect([
        SupportedDPUSizeListSchema,
        v.pipe(
          v.any(),
          v.description('A list of the supported DPU sizes that the application runtime supports.'),
        ),
      ]),
    }),
  ),
  v.description('Contains the application runtime IDs and their supported DPU sizes.'),
)

export type ApplicationDPUSizes = v.InferOutput<typeof ApplicationDPUSizesSchema>

export const ApplicationDPUSizesListSchema = v.array(ApplicationDPUSizesSchema)

export type ApplicationDPUSizesList = v.InferOutput<typeof ApplicationDPUSizesListSchema>

export const ListApplicationDPUSizesOutputSchema = v.partial(
  v.object({
    ApplicationDPUSizes: v.intersect([
      ApplicationDPUSizesListSchema,
      v.pipe(
        v.any(),
        v.description('A list of the supported DPU sizes that the application runtime supports.'),
      ),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        ),
      ),
    ]),
  }),
)

export type ListApplicationDPUSizesOutput = v.InferOutput<
  typeof ListApplicationDPUSizesOutputSchema
>

export const MaxApplicationDPUSizesCountSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type MaxApplicationDPUSizesCount = v.InferOutput<typeof MaxApplicationDPUSizesCountSchema>

export const ListApplicationDPUSizesInputSchema = v.partial(
  v.object({
    MaxResults: v.intersect([
      MaxApplicationDPUSizesCountSchema,
      v.pipe(v.any(), v.description('Specifies the maximum number of results to return.')),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated.',
        ),
      ),
    ]),
  }),
)

export type ListApplicationDPUSizesInput = v.InferOutput<typeof ListApplicationDPUSizesInputSchema>

export const SessionManagerTokenSchema = v.pipe(v.string(), v.maxCodePoints(2048))

export type SessionManagerToken = v.InferOutput<typeof SessionManagerTokenSchema>

export const CalculationSummarySchema = v.pipe(
  v.partial(
    v.object({
      CalculationExecutionId: v.intersect([
        CalculationExecutionIdSchema,
        v.pipe(v.any(), v.description('The calculation execution UUID.')),
      ]),
      Description: v.intersect([
        DescriptionStringSchema,
        v.pipe(v.any(), v.description('A description of the calculation.')),
      ]),
      Status: v.intersect([
        CalculationStatusSchema,
        v.pipe(v.any(), v.description('Contains information about the status of the calculation.')),
      ]),
    }),
  ),
  v.description('Summary information for a notebook calculation.'),
)

export type CalculationSummary = v.InferOutput<typeof CalculationSummarySchema>

export const CalculationsListSchema = v.pipe(
  v.array(CalculationSummarySchema),
  v.minLength(0),
  v.maxLength(100),
)

export type CalculationsList = v.InferOutput<typeof CalculationsListSchema>

export const ListCalculationExecutionsResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      SessionManagerTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        ),
      ),
    ]),
    Calculations: v.intersect([
      CalculationsListSchema,
      v.pipe(v.any(), v.description('A list of <a>CalculationSummary</a> objects.')),
    ]),
  }),
)

export type ListCalculationExecutionsResponse = v.InferOutput<
  typeof ListCalculationExecutionsResponseSchema
>

export const MaxCalculationsCountSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type MaxCalculationsCount = v.InferOutput<typeof MaxCalculationsCountSchema>

export const ListCalculationExecutionsRequestSchema = v.object({
  SessionId: v.intersect([SessionIdSchema, v.pipe(v.any(), v.description('The session ID.'))]),
  StateFilter: v.optional(
    v.intersect([
      CalculationExecutionStateSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A filter for a specific calculation execution state. A description of each state follows.</p> <p> <code>CREATING</code> - The calculation is in the process of being created.</p> <p> <code>CREATED</code> - The calculation has been created and is ready to run.</p> <p> <code>QUEUED</code> - The calculation has been queued for processing.</p> <p> <code>RUNNING</code> - The calculation is running.</p> <p> <code>CANCELING</code> - A request to cancel the calculation has been received and the system is working to stop it.</p> <p> <code>CANCELED</code> - The calculation is no longer running as the result of a cancel request.</p> <p> <code>COMPLETED</code> - The calculation has completed without error.</p> <p> <code>FAILED</code> - The calculation failed and is no longer running.</p>',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxCalculationsCountSchema,
      v.pipe(v.any(), v.description('The maximum number of calculation executions to return.')),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      SessionManagerTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        ),
      ),
    ]),
  ),
})

export type ListCalculationExecutionsRequest = v.InferOutput<
  typeof ListCalculationExecutionsRequestSchema
>

export const CapacityReservationsListSchema = v.array(CapacityReservationSchema)

export type CapacityReservationsList = v.InferOutput<typeof CapacityReservationsListSchema>

export const ListCapacityReservationsOutputSchema = v.object({
  NextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the NextToken from the response object of the previous page call.',
        ),
      ),
    ]),
  ),
  CapacityReservations: v.intersect([
    CapacityReservationsListSchema,
    v.pipe(v.any(), v.description('The capacity reservations for the current account.')),
  ]),
})

export type ListCapacityReservationsOutput = v.InferOutput<
  typeof ListCapacityReservationsOutputSchema
>

export const MaxCapacityReservationsCountSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(50),
)

export type MaxCapacityReservationsCount = v.InferOutput<typeof MaxCapacityReservationsCountSchema>

export const ListCapacityReservationsInputSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxCapacityReservationsCountSchema,
      v.pipe(v.any(), v.description('Specifies the maximum number of results to return.')),
    ]),
  }),
)

export type ListCapacityReservationsInput = v.InferOutput<
  typeof ListCapacityReservationsInputSchema
>

export const DataCatalogSummarySchema = v.pipe(
  v.partial(
    v.object({
      CatalogName: v.intersect([
        CatalogNameStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the data catalog. The catalog name is unique for the Amazon Web Services account and can use a maximum of 127 alphanumeric, underscore, at sign, or hyphen characters. The remainder of the length constraint of 256 is reserved for use by Athena.',
          ),
        ),
      ]),
      Type: v.intersect([
        DataCatalogTypeSchema,
        v.pipe(v.any(), v.description('The data catalog type.')),
      ]),
    }),
  ),
  v.description('The summary information for the data catalog, which includes its name and type.'),
)

export type DataCatalogSummary = v.InferOutput<typeof DataCatalogSummarySchema>

export const DataCatalogSummaryListSchema = v.array(DataCatalogSummarySchema)

export type DataCatalogSummaryList = v.InferOutput<typeof DataCatalogSummaryListSchema>

export const ListDataCatalogsOutputSchema = v.partial(
  v.object({
    DataCatalogsSummary: v.intersect([
      DataCatalogSummaryListSchema,
      v.pipe(v.any(), v.description('A summary list of data catalogs.')),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the NextToken from the response object of the previous page call.',
        ),
      ),
    ]),
  }),
)

export type ListDataCatalogsOutput = v.InferOutput<typeof ListDataCatalogsOutputSchema>

export const MaxDataCatalogsCountSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(2),
  v.maxValue(50),
)

export type MaxDataCatalogsCount = v.InferOutput<typeof MaxDataCatalogsCountSchema>

export const ListDataCatalogsInputSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the NextToken from the response object of the previous page call.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxDataCatalogsCountSchema,
      v.pipe(v.any(), v.description('Specifies the maximum number of data catalogs to return.')),
    ]),
  }),
)

export type ListDataCatalogsInput = v.InferOutput<typeof ListDataCatalogsInputSchema>

export const DatabaseListSchema = v.array(DatabaseSchema)

export type DatabaseList = v.InferOutput<typeof DatabaseListSchema>

export const ListDatabasesOutputSchema = v.partial(
  v.object({
    DatabaseList: v.intersect([
      DatabaseListSchema,
      v.pipe(v.any(), v.description('A list of databases from a data catalog.')),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the NextToken from the response object of the previous page call.',
        ),
      ),
    ]),
  }),
)

export type ListDatabasesOutput = v.InferOutput<typeof ListDatabasesOutputSchema>

export const MaxDatabasesCountSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(50),
)

export type MaxDatabasesCount = v.InferOutput<typeof MaxDatabasesCountSchema>

export const ListDatabasesInputSchema = v.object({
  CatalogName: v.intersect([
    CatalogNameStringSchema,
    v.pipe(
      v.any(),
      v.description('The name of the data catalog that contains the databases to return.'),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxDatabasesCountSchema,
      v.pipe(v.any(), v.description('Specifies the maximum number of results to return.')),
    ]),
  ),
})

export type ListDatabasesInput = v.InferOutput<typeof ListDatabasesInputSchema>

export const EngineVersionsListSchema = v.pipe(
  v.array(EngineVersionSchema),
  v.minLength(0),
  v.maxLength(10),
)

export type EngineVersionsList = v.InferOutput<typeof EngineVersionsListSchema>

export const ListEngineVersionsOutputSchema = v.partial(
  v.object({
    EngineVersions: v.intersect([
      EngineVersionsListSchema,
      v.pipe(
        v.any(),
        v.description('A list of engine versions that are available to choose from.'),
      ),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        ),
      ),
    ]),
  }),
)

export type ListEngineVersionsOutput = v.InferOutput<typeof ListEngineVersionsOutputSchema>

export const MaxEngineVersionsCountSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(10),
)

export type MaxEngineVersionsCount = v.InferOutput<typeof MaxEngineVersionsCountSchema>

export const ListEngineVersionsInputSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxEngineVersionsCountSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of engine versions to return in this request.'),
      ),
    ]),
  }),
)

export type ListEngineVersionsInput = v.InferOutput<typeof ListEngineVersionsInputSchema>

export const ExecutorIdSchema = v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(100000))

export type ExecutorId = v.InferOutput<typeof ExecutorIdSchema>

export const ExecutorTypeSchema = v.picklist(['COORDINATOR', 'GATEWAY', 'WORKER'])

export type ExecutorType = v.InferOutput<typeof ExecutorTypeSchema>

export const ExecutorStateSchema = v.picklist([
  'CREATING',
  'CREATED',
  'REGISTERED',
  'TERMINATING',
  'TERMINATED',
  'FAILED',
])

export type ExecutorState = v.InferOutput<typeof ExecutorStateSchema>

export const ExecutorsSummarySchema = v.pipe(
  v.object({
    ExecutorId: v.intersect([
      ExecutorIdSchema,
      v.pipe(v.any(), v.description('The UUID of the executor.')),
    ]),
    ExecutorType: v.optional(
      v.intersect([
        ExecutorTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of executor used for the application (<code>COORDINATOR</code>, <code>GATEWAY</code>, or <code>WORKER</code>).',
          ),
        ),
      ]),
    ),
    StartDateTime: v.optional(
      v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The date and time that the executor started.')),
      ]),
    ),
    TerminationDateTime: v.optional(
      v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The date and time that the executor was terminated.')),
      ]),
    ),
    ExecutorState: v.optional(
      v.intersect([
        ExecutorStateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The processing state of the executor. A description of each state follows.</p> <p> <code>CREATING</code> - The executor is being started, including acquiring resources.</p> <p> <code>CREATED</code> - The executor has been started.</p> <p> <code>REGISTERED</code> - The executor has been registered.</p> <p> <code>TERMINATING</code> - The executor is in the process of shutting down.</p> <p> <code>TERMINATED</code> - The executor is no longer running.</p> <p> <code>FAILED</code> - Due to a failure, the executor is no longer running.</p>',
          ),
        ),
      ]),
    ),
    ExecutorSize: v.optional(
      v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The smallest unit of compute that a session can request from Athena. Size is measured in data processing unit (DPU) values, a relative measure of processing power.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Contains summary information about an executor.'),
)

export type ExecutorsSummary = v.InferOutput<typeof ExecutorsSummarySchema>

export const ExecutorsSummaryListSchema = v.array(ExecutorsSummarySchema)

export type ExecutorsSummaryList = v.InferOutput<typeof ExecutorsSummaryListSchema>

export const ListExecutorsResponseSchema = v.object({
  SessionId: v.intersect([SessionIdSchema, v.pipe(v.any(), v.description('The session ID.'))]),
  NextToken: v.optional(
    v.intersect([
      SessionManagerTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        ),
      ),
    ]),
  ),
  ExecutorsSummary: v.optional(
    v.intersect([
      ExecutorsSummaryListSchema,
      v.pipe(v.any(), v.description('Contains summary information about the executor.')),
    ]),
  ),
})

export type ListExecutorsResponse = v.InferOutput<typeof ListExecutorsResponseSchema>

export const MaxListExecutorsCountSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type MaxListExecutorsCount = v.InferOutput<typeof MaxListExecutorsCountSchema>

export const ListExecutorsRequestSchema = v.object({
  SessionId: v.intersect([SessionIdSchema, v.pipe(v.any(), v.description('The session ID.'))]),
  ExecutorStateFilter: v.optional(
    v.intersect([
      ExecutorStateSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A filter for a specific executor state. A description of each state follows.</p> <p> <code>CREATING</code> - The executor is being started, including acquiring resources.</p> <p> <code>CREATED</code> - The executor has been started.</p> <p> <code>REGISTERED</code> - The executor has been registered.</p> <p> <code>TERMINATING</code> - The executor is in the process of shutting down.</p> <p> <code>TERMINATED</code> - The executor is no longer running.</p> <p> <code>FAILED</code> - Due to a failure, the executor is no longer running.</p>',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxListExecutorsCountSchema,
      v.pipe(v.any(), v.description('The maximum number of executors to return.')),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      SessionManagerTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        ),
      ),
    ]),
  ),
})

export type ListExecutorsRequest = v.InferOutput<typeof ListExecutorsRequestSchema>

export const ListNamedQueriesOutputSchema = v.partial(
  v.object({
    NamedQueryIds: v.intersect([
      NamedQueryIdListSchema,
      v.pipe(v.any(), v.description('The list of unique query IDs.')),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        ),
      ),
    ]),
  }),
)

export type ListNamedQueriesOutput = v.InferOutput<typeof ListNamedQueriesOutputSchema>

export const MaxNamedQueriesCountSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(50),
)

export type MaxNamedQueriesCount = v.InferOutput<typeof MaxNamedQueriesCountSchema>

export const ListNamedQueriesInputSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxNamedQueriesCountSchema,
      v.pipe(v.any(), v.description('The maximum number of queries to return in this request.')),
    ]),
    WorkGroup: v.intersect([
      WorkGroupNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the workgroup from which the named queries are being returned. If a workgroup is not specified, the saved queries for the primary workgroup are returned.',
        ),
      ),
    ]),
  }),
)

export type ListNamedQueriesInput = v.InferOutput<typeof ListNamedQueriesInputSchema>

export const NotebookMetadataArraySchema = v.array(NotebookMetadataSchema)

export type NotebookMetadataArray = v.InferOutput<typeof NotebookMetadataArraySchema>

export const ListNotebookMetadataOutputSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        ),
      ),
    ]),
    NotebookMetadataList: v.intersect([
      NotebookMetadataArraySchema,
      v.pipe(v.any(), v.description('The list of notebook metadata for the specified workgroup.')),
    ]),
  }),
)

export type ListNotebookMetadataOutput = v.InferOutput<typeof ListNotebookMetadataOutputSchema>

export const FilterDefinitionSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        NotebookNameSchema,
        v.pipe(v.any(), v.description('The name of the notebook to search for.')),
      ]),
    }),
  ),
  v.description('A string for searching notebook names.'),
)

export type FilterDefinition = v.InferOutput<typeof FilterDefinitionSchema>

export const MaxNotebooksCountSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(50),
)

export type MaxNotebooksCount = v.InferOutput<typeof MaxNotebooksCountSchema>

export const ListNotebookMetadataInputSchema = v.object({
  Filters: v.optional(
    v.intersect([FilterDefinitionSchema, v.pipe(v.any(), v.description('Search filter string.'))]),
  ),
  NextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxNotebooksCountSchema,
      v.pipe(v.any(), v.description('Specifies the maximum number of results to return.')),
    ]),
  ),
  WorkGroup: v.intersect([
    WorkGroupNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the Spark enabled workgroup to retrieve notebook metadata for.'),
    ),
  ]),
})

export type ListNotebookMetadataInput = v.InferOutput<typeof ListNotebookMetadataInputSchema>

export const NotebookSessionSummarySchema = v.pipe(
  v.partial(
    v.object({
      SessionId: v.intersect([
        SessionIdSchema,
        v.pipe(v.any(), v.description('The notebook session ID.')),
      ]),
      CreationTime: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The time when the notebook session was created.')),
      ]),
    }),
  ),
  v.description('Contains the notebook session ID and notebook session creation time.'),
)

export type NotebookSessionSummary = v.InferOutput<typeof NotebookSessionSummarySchema>

export const NotebookSessionsListSchema = v.pipe(
  v.pipe(v.array(NotebookSessionSummarySchema), v.minLength(0), v.maxLength(10)),
  v.description('A list of notebook sessions.'),
)

export type NotebookSessionsList = v.InferOutput<typeof NotebookSessionsListSchema>

export const ListNotebookSessionsResponseSchema = v.object({
  NotebookSessionsList: v.intersect([
    NotebookSessionsListSchema,
    v.pipe(v.any(), v.description('A list of the sessions belonging to the notebook.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        ),
      ),
    ]),
  ),
})

export type ListNotebookSessionsResponse = v.InferOutput<typeof ListNotebookSessionsResponseSchema>

export const MaxSessionsCountSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type MaxSessionsCount = v.InferOutput<typeof MaxSessionsCountSchema>

export const ListNotebookSessionsRequestSchema = v.object({
  NotebookId: v.intersect([
    NotebookIdSchema,
    v.pipe(v.any(), v.description('The ID of the notebook to list sessions for.')),
  ]),
  MaxResults: v.optional(
    v.intersect([
      MaxSessionsCountSchema,
      v.pipe(v.any(), v.description('The maximum number of notebook sessions to return.')),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        ),
      ),
    ]),
  ),
})

export type ListNotebookSessionsRequest = v.InferOutput<typeof ListNotebookSessionsRequestSchema>

export const PreparedStatementSummarySchema = v.pipe(
  v.partial(
    v.object({
      StatementName: v.intersect([
        StatementNameSchema,
        v.pipe(v.any(), v.description('The name of the prepared statement.')),
      ]),
      LastModifiedTime: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The last modified time of the prepared statement.')),
      ]),
    }),
  ),
  v.description('The name and last modified time of the prepared statement.'),
)

export type PreparedStatementSummary = v.InferOutput<typeof PreparedStatementSummarySchema>

export const PreparedStatementsListSchema = v.pipe(
  v.array(PreparedStatementSummarySchema),
  v.minLength(0),
  v.maxLength(50),
)

export type PreparedStatementsList = v.InferOutput<typeof PreparedStatementsListSchema>

export const ListPreparedStatementsOutputSchema = v.partial(
  v.object({
    PreparedStatements: v.intersect([
      PreparedStatementsListSchema,
      v.pipe(v.any(), v.description('The list of prepared statements for the workgroup.')),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        ),
      ),
    ]),
  }),
)

export type ListPreparedStatementsOutput = v.InferOutput<typeof ListPreparedStatementsOutputSchema>

export const MaxPreparedStatementsCountSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(50),
)

export type MaxPreparedStatementsCount = v.InferOutput<typeof MaxPreparedStatementsCountSchema>

export const ListPreparedStatementsInputSchema = v.object({
  WorkGroup: v.intersect([
    WorkGroupNameSchema,
    v.pipe(v.any(), v.description('The workgroup to list the prepared statements for.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxPreparedStatementsCountSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return in this request.')),
    ]),
  ),
})

export type ListPreparedStatementsInput = v.InferOutput<typeof ListPreparedStatementsInputSchema>

export const ListQueryExecutionsOutputSchema = v.partial(
  v.object({
    QueryExecutionIds: v.intersect([
      QueryExecutionIdListSchema,
      v.pipe(
        v.any(),
        v.description('The unique IDs of each query execution as an array of strings.'),
      ),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description('A token to be used by the next request if this request is truncated.'),
      ),
    ]),
  }),
)

export type ListQueryExecutionsOutput = v.InferOutput<typeof ListQueryExecutionsOutputSchema>

export const MaxQueryExecutionsCountSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(50),
)

export type MaxQueryExecutionsCount = v.InferOutput<typeof MaxQueryExecutionsCountSchema>

export const ListQueryExecutionsInputSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxQueryExecutionsCountSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of query executions to return in this request.'),
      ),
    ]),
    WorkGroup: v.intersect([
      WorkGroupNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the workgroup from which queries are being returned. If a workgroup is not specified, a list of available query execution IDs for the queries in the primary workgroup is returned.',
        ),
      ),
    ]),
  }),
)

export type ListQueryExecutionsInput = v.InferOutput<typeof ListQueryExecutionsInputSchema>

export const SessionSummarySchema = v.pipe(
  v.partial(
    v.object({
      SessionId: v.intersect([SessionIdSchema, v.pipe(v.any(), v.description('The session ID.'))]),
      Description: v.intersect([
        DescriptionStringSchema,
        v.pipe(v.any(), v.description('The session description.')),
      ]),
      EngineVersion: v.intersect([
        EngineVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The engine version used by the session (for example, <code>PySpark engine version 3</code>).',
          ),
        ),
      ]),
      NotebookVersion: v.intersect([
        NameStringSchema,
        v.pipe(v.any(), v.description('The notebook version.')),
      ]),
      Status: v.intersect([
        SessionStatusSchema,
        v.pipe(v.any(), v.description('Contains information about the session status.')),
      ]),
    }),
  ),
  v.description('Contains summary information about a session.'),
)

export type SessionSummary = v.InferOutput<typeof SessionSummarySchema>

export const SessionsListSchema = v.pipe(
  v.array(SessionSummarySchema),
  v.minLength(0),
  v.maxLength(100),
)

export type SessionsList = v.InferOutput<typeof SessionsListSchema>

export const ListSessionsResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      SessionManagerTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        ),
      ),
    ]),
    Sessions: v.intersect([
      SessionsListSchema,
      v.pipe(v.any(), v.description('A list of sessions.')),
    ]),
  }),
)

export type ListSessionsResponse = v.InferOutput<typeof ListSessionsResponseSchema>

export const ListSessionsRequestSchema = v.object({
  WorkGroup: v.intersect([
    WorkGroupNameSchema,
    v.pipe(v.any(), v.description('The workgroup to which the session belongs.')),
  ]),
  StateFilter: v.optional(
    v.intersect([
      SessionStateSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A filter for a specific session state. A description of each state follows.</p> <p> <code>CREATING</code> - The session is being started, including acquiring resources.</p> <p> <code>CREATED</code> - The session has been started.</p> <p> <code>IDLE</code> - The session is able to accept a calculation.</p> <p> <code>BUSY</code> - The session is processing another task and is unable to accept a calculation.</p> <p> <code>TERMINATING</code> - The session is in the process of shutting down.</p> <p> <code>TERMINATED</code> - The session and its resources are no longer running.</p> <p> <code>DEGRADED</code> - The session has no healthy coordinators.</p> <p> <code>FAILED</code> - Due to a failure, the session and its resources are no longer running.</p>',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxSessionsCountSchema,
      v.pipe(v.any(), v.description('The maximum number of sessions to return.')),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      SessionManagerTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        ),
      ),
    ]),
  ),
})

export type ListSessionsRequest = v.InferOutput<typeof ListSessionsRequestSchema>

export const TableMetadataListSchema = v.array(TableMetadataSchema)

export type TableMetadataList = v.InferOutput<typeof TableMetadataListSchema>

export const ListTableMetadataOutputSchema = v.partial(
  v.object({
    TableMetadataList: v.intersect([
      TableMetadataListSchema,
      v.pipe(v.any(), v.description('A list of table metadata.')),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the NextToken from the response object of the previous page call.',
        ),
      ),
    ]),
  }),
)

export type ListTableMetadataOutput = v.InferOutput<typeof ListTableMetadataOutputSchema>

export const ExpressionStringSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type ExpressionString = v.InferOutput<typeof ExpressionStringSchema>

export const MaxTableMetadataCountSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(50),
)

export type MaxTableMetadataCount = v.InferOutput<typeof MaxTableMetadataCountSchema>

export const ListTableMetadataInputSchema = v.object({
  CatalogName: v.intersect([
    CatalogNameStringSchema,
    v.pipe(
      v.any(),
      v.description('The name of the data catalog for which table metadata should be returned.'),
    ),
  ]),
  DatabaseName: v.intersect([
    NameStringSchema,
    v.pipe(
      v.any(),
      v.description('The name of the database for which table metadata should be returned.'),
    ),
  ]),
  Expression: v.optional(
    v.intersect([
      ExpressionStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A regex filter that pattern-matches table names. If no expression is supplied, metadata for all tables are listed.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the NextToken from the response object of the previous page call.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxTableMetadataCountSchema,
      v.pipe(v.any(), v.description('Specifies the maximum number of results to return.')),
    ]),
  ),
})

export type ListTableMetadataInput = v.InferOutput<typeof ListTableMetadataInputSchema>

export const ListTagsForResourceOutputSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The list of tags associated with the specified resource.')),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description('A token to be used by the next request if this request is truncated.'),
      ),
    ]),
  }),
)

export type ListTagsForResourceOutput = v.InferOutput<typeof ListTagsForResourceOutputSchema>

export const AmazonResourceNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(1011),
)

export type AmazonResourceName = v.InferOutput<typeof AmazonResourceNameSchema>

export const MaxTagsCountSchema = v.pipe(v.number(), v.integer(), v.minValue(75))

export type MaxTagsCount = v.InferOutput<typeof MaxTagsCountSchema>

export const ListTagsForResourceInputSchema = v.object({
  ResourceARN: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(v.any(), v.description('Lists the tags for the resource with the specified ARN.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no additional results for this request, where the request lists the tags for the resource with the specified ARN.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxTagsCountSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to be returned per request that lists the tags for the resource.',
        ),
      ),
    ]),
  ),
})

export type ListTagsForResourceInput = v.InferOutput<typeof ListTagsForResourceInputSchema>

export const WorkGroupSummarySchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        WorkGroupNameSchema,
        v.pipe(v.any(), v.description('The name of the workgroup.')),
      ]),
      State: v.intersect([
        WorkGroupStateSchema,
        v.pipe(v.any(), v.description('The state of the workgroup.')),
      ]),
      Description: v.intersect([
        WorkGroupDescriptionStringSchema,
        v.pipe(v.any(), v.description('The workgroup description.')),
      ]),
      CreationTime: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The workgroup creation date and time.')),
      ]),
      EngineVersion: v.intersect([
        EngineVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The engine version setting for all queries on the workgroup. Queries on the <code>AmazonAthenaPreviewFunctionality</code> workgroup run on the preview engine regardless of this setting.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The summary information for the workgroup, which includes its name, state, description, and the date and time it was created.',
  ),
)

export type WorkGroupSummary = v.InferOutput<typeof WorkGroupSummarySchema>

export const WorkGroupsListSchema = v.pipe(
  v.array(WorkGroupSummarySchema),
  v.minLength(0),
  v.maxLength(50),
)

export type WorkGroupsList = v.InferOutput<typeof WorkGroupsListSchema>

export const ListWorkGroupsOutputSchema = v.partial(
  v.object({
    WorkGroups: v.intersect([
      WorkGroupsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of <a>WorkGroupSummary</a> objects that include the names, descriptions, creation times, and states for each workgroup.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        ),
      ),
    ]),
  }),
)

export type ListWorkGroupsOutput = v.InferOutput<typeof ListWorkGroupsOutputSchema>

export const MaxWorkGroupsCountSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(50),
)

export type MaxWorkGroupsCount = v.InferOutput<typeof MaxWorkGroupsCountSchema>

export const ListWorkGroupsInputSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxWorkGroupsCountSchema,
      v.pipe(v.any(), v.description('The maximum number of workgroups to return in this request.')),
    ]),
  }),
)

export type ListWorkGroupsInput = v.InferOutput<typeof ListWorkGroupsInputSchema>

export const PutCapacityAssignmentConfigurationOutputSchema = v.partial(v.object({}))

export type PutCapacityAssignmentConfigurationOutput = v.InferOutput<
  typeof PutCapacityAssignmentConfigurationOutputSchema
>

export const PutCapacityAssignmentConfigurationInputSchema = v.object({
  CapacityReservationName: v.intersect([
    CapacityReservationNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the capacity reservation to put a capacity assignment configuration for.',
      ),
    ),
  ]),
  CapacityAssignments: v.intersect([
    CapacityAssignmentsListSchema,
    v.pipe(
      v.any(),
      v.description('The list of assignments for the capacity assignment configuration.'),
    ),
  ]),
})

export type PutCapacityAssignmentConfigurationInput = v.InferOutput<
  typeof PutCapacityAssignmentConfigurationInputSchema
>

export const StartCalculationExecutionResponseSchema = v.partial(
  v.object({
    CalculationExecutionId: v.intersect([
      CalculationExecutionIdSchema,
      v.pipe(v.any(), v.description('The calculation execution UUID.')),
    ]),
    State: v.intersect([
      CalculationExecutionStateSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> <code>CREATING</code> - The calculation is in the process of being created.</p> <p> <code>CREATED</code> - The calculation has been created and is ready to run.</p> <p> <code>QUEUED</code> - The calculation has been queued for processing.</p> <p> <code>RUNNING</code> - The calculation is running.</p> <p> <code>CANCELING</code> - A request to cancel the calculation has been received and the system is working to stop it.</p> <p> <code>CANCELED</code> - The calculation is no longer running as the result of a cancel request.</p> <p> <code>COMPLETED</code> - The calculation has completed without error.</p> <p> <code>FAILED</code> - The calculation failed and is no longer running.</p>',
        ),
      ),
    ]),
  }),
)

export type StartCalculationExecutionResponse = v.InferOutput<
  typeof StartCalculationExecutionResponseSchema
>

export const CalculationConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      CodeBlock: v.intersect([
        CodeBlockSchema,
        v.pipe(v.any(), v.description('A string that contains the code for the calculation.')),
      ]),
    }),
  ),
  v.description('Contains configuration information for the calculation.'),
)

export type CalculationConfiguration = v.InferOutput<typeof CalculationConfigurationSchema>

export const StartCalculationExecutionRequestSchema = v.object({
  SessionId: v.intersect([SessionIdSchema, v.pipe(v.any(), v.description('The session ID.'))]),
  Description: v.optional(
    v.intersect([
      DescriptionStringSchema,
      v.pipe(v.any(), v.description('A description of the calculation.')),
    ]),
  ),
  CalculationConfiguration: v.optional(
    v.intersect([
      CalculationConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains configuration information for the calculation.Kepler Post GA Tasks : https://sim.amazon.com/issues/ATHENA-39828',
        ),
        v.metadata({ deprecated: true }),
      ),
    ]),
  ),
  CodeBlock: v.optional(
    v.intersect([
      CodeBlockSchema,
      v.pipe(v.any(), v.description('A string that contains the code of the calculation.')),
    ]),
  ),
  ClientRequestToken: v.optional(
    v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A unique case-sensitive string used to ensure the request to create the calculation is idempotent (executes only once). If another <code>StartCalculationExecutionRequest</code> is received, the same response is returned and another calculation is not created. If a parameter has changed, an error is returned.</p> <important> <p>This token is listed as not required because Amazon Web Services SDKs (for example the Amazon Web Services SDK for Java) auto-generate the token for users. If you are not using the Amazon Web Services SDK or the Amazon Web Services CLI, you must provide this token or the action will fail.</p> </important>',
        ),
      ),
    ]),
  ),
})

export type StartCalculationExecutionRequest = v.InferOutput<
  typeof StartCalculationExecutionRequestSchema
>

export const StartQueryExecutionOutputSchema = v.partial(
  v.object({
    QueryExecutionId: v.intersect([
      QueryExecutionIdSchema,
      v.pipe(
        v.any(),
        v.description('The unique ID of the query that ran as a result of this request.'),
      ),
    ]),
  }),
)

export type StartQueryExecutionOutput = v.InferOutput<typeof StartQueryExecutionOutputSchema>

export const StartQueryExecutionInputSchema = v.object({
  QueryString: v.intersect([
    QueryStringSchema,
    v.pipe(v.any(), v.description('The SQL query statements to be executed.')),
  ]),
  ClientRequestToken: v.optional(
    v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A unique case-sensitive string used to ensure the request to create the query is idempotent (executes only once). If another <code>StartQueryExecution</code> request is received, the same response is returned and another query is not created. If a parameter has changed, for example, the <code>QueryString</code>, an error is returned.</p> <important> <p>This token is listed as not required because Amazon Web Services SDKs (for example the Amazon Web Services SDK for Java) auto-generate the token for users. If you are not using the Amazon Web Services SDK or the Amazon Web Services CLI, you must provide this token or the action will fail.</p> </important>',
        ),
      ),
    ]),
  ),
  QueryExecutionContext: v.optional(
    v.intersect([
      QueryExecutionContextSchema,
      v.pipe(v.any(), v.description('The database within which the query executes.')),
    ]),
  ),
  ResultConfiguration: v.optional(
    v.intersect([
      ResultConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies information about where and how to save the results of the query execution. If the query runs in a workgroup, then workgroup's settings may override query settings. This affects the query results location. The workgroup settings override is specified in EnforceWorkGroupConfiguration (true/false) in the WorkGroupConfiguration. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a>.",
        ),
      ),
    ]),
  ),
  WorkGroup: v.optional(
    v.intersect([
      WorkGroupNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the workgroup in which the query is being started.'),
      ),
    ]),
  ),
  ExecutionParameters: v.optional(
    v.intersect([
      ExecutionParametersSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of values for the parameters in a query. The values are applied sequentially to the parameters in the query in the order in which the parameters occur.',
        ),
      ),
    ]),
  ),
  ResultReuseConfiguration: v.optional(
    v.intersect([
      ResultReuseConfigurationSchema,
      v.pipe(v.any(), v.description('Specifies the query result reuse behavior for the query.')),
    ]),
  ),
})

export type StartQueryExecutionInput = v.InferOutput<typeof StartQueryExecutionInputSchema>

export const StartSessionResponseSchema = v.partial(
  v.object({
    SessionId: v.intersect([SessionIdSchema, v.pipe(v.any(), v.description('The session ID.'))]),
    State: v.intersect([
      SessionStateSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The state of the session. A description of each state follows.</p> <p> <code>CREATING</code> - The session is being started, including acquiring resources.</p> <p> <code>CREATED</code> - The session has been started.</p> <p> <code>IDLE</code> - The session is able to accept a calculation.</p> <p> <code>BUSY</code> - The session is processing another task and is unable to accept a calculation.</p> <p> <code>TERMINATING</code> - The session is in the process of shutting down.</p> <p> <code>TERMINATED</code> - The session and its resources are no longer running.</p> <p> <code>DEGRADED</code> - The session has no healthy coordinators.</p> <p> <code>FAILED</code> - Due to a failure, the session and its resources are no longer running.</p>',
        ),
      ),
    ]),
  }),
)

export type StartSessionResponse = v.InferOutput<typeof StartSessionResponseSchema>

export const SessionIdleTimeoutInMinutesSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(480),
)

export type SessionIdleTimeoutInMinutes = v.InferOutput<typeof SessionIdleTimeoutInMinutesSchema>

export const StartSessionRequestSchema = v.object({
  Description: v.optional(
    v.intersect([
      DescriptionStringSchema,
      v.pipe(v.any(), v.description('The session description.')),
    ]),
  ),
  WorkGroup: v.intersect([
    WorkGroupNameSchema,
    v.pipe(v.any(), v.description('The workgroup to which the session belongs.')),
  ]),
  EngineConfiguration: v.intersect([
    EngineConfigurationSchema,
    v.pipe(
      v.any(),
      v.description(
        'Contains engine data processing unit (DPU) configuration settings and parameter mappings.',
      ),
    ),
  ]),
  NotebookVersion: v.optional(
    v.intersect([
      NameStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The notebook version. This value is supplied automatically for notebook sessions in the Athena console and is not required for programmatic session access. The only valid notebook version is <code>Athena notebook version 1</code>. If you specify a value for <code>NotebookVersion</code>, you must also specify a value for <code>NotebookId</code>. See <a>EngineConfiguration$AdditionalConfigs</a>.',
        ),
      ),
    ]),
  ),
  SessionIdleTimeoutInMinutes: v.optional(
    v.intersect([
      SessionIdleTimeoutInMinutesSchema,
      v.pipe(v.any(), v.description('The idle timeout in minutes for the session.')),
    ]),
  ),
  ClientRequestToken: v.optional(
    v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A unique case-sensitive string used to ensure the request to create the session is idempotent (executes only once). If another <code>StartSessionRequest</code> is received, the same response is returned and another session is not created. If a parameter has changed, an error is returned.</p> <important> <p>This token is listed as not required because Amazon Web Services SDKs (for example the Amazon Web Services SDK for Java) auto-generate the token for users. If you are not using the Amazon Web Services SDK or the Amazon Web Services CLI, you must provide this token or the action will fail.</p> </important>',
        ),
      ),
    ]),
  ),
})

export type StartSessionRequest = v.InferOutput<typeof StartSessionRequestSchema>

export const SessionAlreadyExistsExceptionSchema = v.any()

export type SessionAlreadyExistsException = v.InferOutput<
  typeof SessionAlreadyExistsExceptionSchema
>

export const StopCalculationExecutionResponseSchema = v.partial(
  v.object({
    State: v.intersect([
      CalculationExecutionStateSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> <code>CREATING</code> - The calculation is in the process of being created.</p> <p> <code>CREATED</code> - The calculation has been created and is ready to run.</p> <p> <code>QUEUED</code> - The calculation has been queued for processing.</p> <p> <code>RUNNING</code> - The calculation is running.</p> <p> <code>CANCELING</code> - A request to cancel the calculation has been received and the system is working to stop it.</p> <p> <code>CANCELED</code> - The calculation is no longer running as the result of a cancel request.</p> <p> <code>COMPLETED</code> - The calculation has completed without error.</p> <p> <code>FAILED</code> - The calculation failed and is no longer running.</p>',
        ),
      ),
    ]),
  }),
)

export type StopCalculationExecutionResponse = v.InferOutput<
  typeof StopCalculationExecutionResponseSchema
>

export const StopCalculationExecutionRequestSchema = v.object({
  CalculationExecutionId: v.intersect([
    CalculationExecutionIdSchema,
    v.pipe(v.any(), v.description('The calculation execution UUID.')),
  ]),
})

export type StopCalculationExecutionRequest = v.InferOutput<
  typeof StopCalculationExecutionRequestSchema
>

export const StopQueryExecutionOutputSchema = v.partial(v.object({}))

export type StopQueryExecutionOutput = v.InferOutput<typeof StopQueryExecutionOutputSchema>

export const StopQueryExecutionInputSchema = v.object({
  QueryExecutionId: v.intersect([
    QueryExecutionIdSchema,
    v.pipe(v.any(), v.description('The unique ID of the query execution to stop.')),
  ]),
})

export type StopQueryExecutionInput = v.InferOutput<typeof StopQueryExecutionInputSchema>

export const TagResourceOutputSchema = v.partial(v.object({}))

export type TagResourceOutput = v.InferOutput<typeof TagResourceOutputSchema>

export const TagResourceInputSchema = v.object({
  ResourceARN: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description('Specifies the ARN of the Athena resource to which tags are to be added.'),
    ),
  ]),
  Tags: v.intersect([
    TagListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A collection of one or more tags, separated by commas, to be added to an Athena resource.',
      ),
    ),
  ]),
})

export type TagResourceInput = v.InferOutput<typeof TagResourceInputSchema>

export const TerminateSessionResponseSchema = v.partial(
  v.object({
    State: v.intersect([
      SessionStateSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The state of the session. A description of each state follows.</p> <p> <code>CREATING</code> - The session is being started, including acquiring resources.</p> <p> <code>CREATED</code> - The session has been started.</p> <p> <code>IDLE</code> - The session is able to accept a calculation.</p> <p> <code>BUSY</code> - The session is processing another task and is unable to accept a calculation.</p> <p> <code>TERMINATING</code> - The session is in the process of shutting down.</p> <p> <code>TERMINATED</code> - The session and its resources are no longer running.</p> <p> <code>DEGRADED</code> - The session has no healthy coordinators.</p> <p> <code>FAILED</code> - Due to a failure, the session and its resources are no longer running.</p>',
        ),
      ),
    ]),
  }),
)

export type TerminateSessionResponse = v.InferOutput<typeof TerminateSessionResponseSchema>

export const TerminateSessionRequestSchema = v.object({
  SessionId: v.intersect([SessionIdSchema, v.pipe(v.any(), v.description('The session ID.'))]),
})

export type TerminateSessionRequest = v.InferOutput<typeof TerminateSessionRequestSchema>

export const UntagResourceOutputSchema = v.partial(v.object({}))

export type UntagResourceOutput = v.InferOutput<typeof UntagResourceOutputSchema>

export const TagKeyListSchema = v.array(TagKeySchema)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceInputSchema = v.object({
  ResourceARN: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description('Specifies the ARN of the resource from which tags are to be removed.'),
    ),
  ]),
  TagKeys: v.intersect([
    TagKeyListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A comma-separated list of one or more tag keys whose tags are to be removed from the specified resource.',
      ),
    ),
  ]),
})

export type UntagResourceInput = v.InferOutput<typeof UntagResourceInputSchema>

export const UpdateCapacityReservationOutputSchema = v.partial(v.object({}))

export type UpdateCapacityReservationOutput = v.InferOutput<
  typeof UpdateCapacityReservationOutputSchema
>

export const UpdateCapacityReservationInputSchema = v.object({
  TargetDpus: v.intersect([
    TargetDpusIntegerSchema,
    v.pipe(v.any(), v.description('The new number of requested data processing units.')),
  ]),
  Name: v.intersect([
    CapacityReservationNameSchema,
    v.pipe(v.any(), v.description('The name of the capacity reservation.')),
  ]),
})

export type UpdateCapacityReservationInput = v.InferOutput<
  typeof UpdateCapacityReservationInputSchema
>

export const UpdateDataCatalogOutputSchema = v.partial(v.object({}))

export type UpdateDataCatalogOutput = v.InferOutput<typeof UpdateDataCatalogOutputSchema>

export const UpdateDataCatalogInputSchema = v.object({
  Name: v.intersect([
    CatalogNameStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the data catalog to update. The catalog name must be unique for the Amazon Web Services account and can use a maximum of 127 alphanumeric, underscore, at sign, or hyphen characters. The remainder of the length constraint of 256 is reserved for use by Athena.',
      ),
    ),
  ]),
  Type: v.intersect([
    DataCatalogTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the type of data catalog to update. Specify <code>LAMBDA</code> for a federated catalog, <code>HIVE</code> for an external hive metastore, or <code>GLUE</code> for an Glue Data Catalog.',
      ),
    ),
  ]),
  Description: v.optional(
    v.intersect([
      DescriptionStringSchema,
      v.pipe(v.any(), v.description('New or modified text that describes the data catalog.')),
    ]),
  ),
  Parameters: v.optional(
    v.intersect([
      ParametersMapSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the Lambda function or functions to use for updating the data catalog. This is a mapping whose values depend on the catalog type. </p> <ul> <li> <p>For the <code>HIVE</code> data catalog type, use the following syntax. The <code>metadata-function</code> parameter is required. <code>The sdk-version</code> parameter is optional and defaults to the currently supported version.</p> <p> <code>metadata-function=<i>lambda_arn</i>, sdk-version=<i>version_number</i> </code> </p> </li> <li> <p>For the <code>LAMBDA</code> data catalog type, use one of the following sets of required parameters, but not both.</p> <ul> <li> <p>If you have one Lambda function that processes metadata and another for reading the actual data, use the following syntax. Both parameters are required.</p> <p> <code>metadata-function=<i>lambda_arn</i>, record-function=<i>lambda_arn</i> </code> </p> </li> <li> <p> If you have a composite Lambda function that processes both metadata and data, use the following syntax to specify your Lambda function.</p> <p> <code>function=<i>lambda_arn</i> </code> </p> </li> </ul> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type UpdateDataCatalogInput = v.InferOutput<typeof UpdateDataCatalogInputSchema>

export const UpdateNamedQueryOutputSchema = v.partial(v.object({}))

export type UpdateNamedQueryOutput = v.InferOutput<typeof UpdateNamedQueryOutputSchema>

export const NamedQueryDescriptionStringSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(1024),
)

export type NamedQueryDescriptionString = v.InferOutput<typeof NamedQueryDescriptionStringSchema>

export const UpdateNamedQueryInputSchema = v.object({
  NamedQueryId: v.intersect([
    NamedQueryIdSchema,
    v.pipe(v.any(), v.description('The unique identifier (UUID) of the query.')),
  ]),
  Name: v.intersect([NameStringSchema, v.pipe(v.any(), v.description('The name of the query.'))]),
  Description: v.optional(
    v.intersect([
      NamedQueryDescriptionStringSchema,
      v.pipe(v.any(), v.description('The query description.')),
    ]),
  ),
  QueryString: v.intersect([
    QueryStringSchema,
    v.pipe(v.any(), v.description('The contents of the query with all query statements.')),
  ]),
})

export type UpdateNamedQueryInput = v.InferOutput<typeof UpdateNamedQueryInputSchema>

export const UpdateNotebookOutputSchema = v.partial(v.object({}))

export type UpdateNotebookOutput = v.InferOutput<typeof UpdateNotebookOutputSchema>

export const UpdateNotebookInputSchema = v.object({
  NotebookId: v.intersect([
    NotebookIdSchema,
    v.pipe(v.any(), v.description('The ID of the notebook to update.')),
  ]),
  Payload: v.intersect([
    PayloadSchema,
    v.pipe(v.any(), v.description('The updated content for the notebook.')),
  ]),
  Type: v.intersect([
    NotebookTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The notebook content type. Currently, the only valid type is <code>IPYNB</code>.',
      ),
    ),
  ]),
  SessionId: v.optional(
    v.intersect([
      SessionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The active notebook session ID. Required if the notebook has an active session.',
        ),
      ),
    ]),
  ),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A unique case-sensitive string used to ensure the request to create the notebook is idempotent (executes only once).</p> <important> <p>This token is listed as not required because Amazon Web Services SDKs (for example the Amazon Web Services SDK for Java) auto-generate the token for you. If you are not using the Amazon Web Services SDK or the Amazon Web Services CLI, you must provide this token or the action will fail.</p> </important>',
        ),
      ),
    ]),
  ),
})

export type UpdateNotebookInput = v.InferOutput<typeof UpdateNotebookInputSchema>

export const UpdateNotebookMetadataOutputSchema = v.partial(v.object({}))

export type UpdateNotebookMetadataOutput = v.InferOutput<typeof UpdateNotebookMetadataOutputSchema>

export const UpdateNotebookMetadataInputSchema = v.object({
  NotebookId: v.intersect([
    NotebookIdSchema,
    v.pipe(v.any(), v.description('The ID of the notebook to update the metadata for.')),
  ]),
  ClientRequestToken: v.optional(
    v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A unique case-sensitive string used to ensure the request to create the notebook is idempotent (executes only once).</p> <important> <p>This token is listed as not required because Amazon Web Services SDKs (for example the Amazon Web Services SDK for Java) auto-generate the token for you. If you are not using the Amazon Web Services SDK or the Amazon Web Services CLI, you must provide this token or the action will fail.</p> </important>',
        ),
      ),
    ]),
  ),
  Name: v.intersect([
    NotebookNameSchema,
    v.pipe(v.any(), v.description('The name to update the notebook to.')),
  ]),
})

export type UpdateNotebookMetadataInput = v.InferOutput<typeof UpdateNotebookMetadataInputSchema>

export const UpdatePreparedStatementOutputSchema = v.partial(v.object({}))

export type UpdatePreparedStatementOutput = v.InferOutput<
  typeof UpdatePreparedStatementOutputSchema
>

export const UpdatePreparedStatementInputSchema = v.object({
  StatementName: v.intersect([
    StatementNameSchema,
    v.pipe(v.any(), v.description('The name of the prepared statement.')),
  ]),
  WorkGroup: v.intersect([
    WorkGroupNameSchema,
    v.pipe(v.any(), v.description('The workgroup for the prepared statement.')),
  ]),
  QueryStatement: v.intersect([
    QueryStringSchema,
    v.pipe(v.any(), v.description('The query string for the prepared statement.')),
  ]),
  Description: v.optional(
    v.intersect([
      DescriptionStringSchema,
      v.pipe(v.any(), v.description('The description of the prepared statement.')),
    ]),
  ),
})

export type UpdatePreparedStatementInput = v.InferOutput<typeof UpdatePreparedStatementInputSchema>

export const UpdateWorkGroupOutputSchema = v.partial(v.object({}))

export type UpdateWorkGroupOutput = v.InferOutput<typeof UpdateWorkGroupOutputSchema>

export const ResultConfigurationUpdatesSchema = v.pipe(
  v.partial(
    v.object({
      OutputLocation: v.intersect([
        ResultOutputLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The location in Amazon S3 where your query and calculation results are stored, such as <code>s3://path/to/query/bucket/</code>. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/querying.html">Working with query results, recent queries, and output files</a>. If workgroup settings override client-side settings, then the query uses the location for the query results and the encryption configuration that are specified for the workgroup. The "workgroup settings override" is specified in <code>EnforceWorkGroupConfiguration</code> (true/false) in the <code>WorkGroupConfiguration</code>. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a>.',
          ),
        ),
      ]),
      RemoveOutputLocation: v.intersect([
        BoxedBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'If set to "true", indicates that the previously-specified query results location (also known as a client-side setting) for queries in this workgroup should be ignored and set to null. If set to "false" or not set, and a value is present in the <code>OutputLocation</code> in <code>ResultConfigurationUpdates</code> (the client-side setting), the <code>OutputLocation</code> in the workgroup\'s <code>ResultConfiguration</code> will be updated with the new value. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/workgroups-settings-override.html">Workgroup Settings Override Client-Side Settings</a>.',
          ),
        ),
      ]),
      EncryptionConfiguration: v.intersect([
        EncryptionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The encryption configuration for query and calculation results.'),
        ),
      ]),
      RemoveEncryptionConfiguration: v.intersect([
        BoxedBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'If set to "true", indicates that the previously-specified encryption configuration (also known as the client-side setting) for queries in this workgroup should be ignored and set to null. If set to "false" or not set, and a value is present in the <code>EncryptionConfiguration</code> in <code>ResultConfigurationUpdates</code> (the client-side setting), the <code>EncryptionConfiguration</code> in the workgroup\'s <code>ResultConfiguration</code> will be updated with the new value. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/workgroups-settings-override.html">Workgroup Settings Override Client-Side Settings</a>.',
          ),
        ),
      ]),
      ExpectedBucketOwner: v.intersect([
        AwsAccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Web Services account ID that you expect to be the owner of the Amazon S3 bucket specified by <a>ResultConfiguration$OutputLocation</a>. If set, Athena uses the value for <code>ExpectedBucketOwner</code> when it makes Amazon S3 calls to your specified output location. If the <code>ExpectedBucketOwner</code> Amazon Web Services account ID does not match the actual owner of the Amazon S3 bucket, the call fails with a permissions error.</p> <p>If workgroup settings override client-side settings, then the query uses the <code>ExpectedBucketOwner</code> setting that is specified for the workgroup, and also uses the location for storing query results specified in the workgroup. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a> and <a href="https://docs.aws.amazon.com/athena/latest/ug/workgroups-settings-override.html">Workgroup Settings Override Client-Side Settings</a>.</p>',
          ),
        ),
      ]),
      RemoveExpectedBucketOwner: v.intersect([
        BoxedBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'If set to "true", removes the Amazon Web Services account ID previously specified for <a>ResultConfiguration$ExpectedBucketOwner</a>. If set to "false" or not set, and a value is present in the <code>ExpectedBucketOwner</code> in <code>ResultConfigurationUpdates</code> (the client-side setting), the <code>ExpectedBucketOwner</code> in the workgroup\'s <code>ResultConfiguration</code> is updated with the new value. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/workgroups-settings-override.html">Workgroup Settings Override Client-Side Settings</a>.',
          ),
        ),
      ]),
      AclConfiguration: v.intersect([
        AclConfigurationSchema,
        v.pipe(v.any(), v.description('The ACL configuration for the query results.')),
      ]),
      RemoveAclConfiguration: v.intersect([
        BoxedBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'If set to <code>true</code>, indicates that the previously-specified ACL configuration for queries in this workgroup should be ignored and set to null. If set to <code>false</code> or not set, and a value is present in the <code>AclConfiguration</code> of <code>ResultConfigurationUpdates</code>, the <code>AclConfiguration</code> in the workgroup\'s <code>ResultConfiguration</code> is updated with the new value. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/workgroups-settings-override.html">Workgroup Settings Override Client-Side Settings</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The information about the updates in the query results, such as output location and encryption configuration for the query results.',
  ),
)

export type ResultConfigurationUpdates = v.InferOutput<typeof ResultConfigurationUpdatesSchema>

export const WorkGroupConfigurationUpdatesSchema = v.pipe(
  v.partial(
    v.object({
      EnforceWorkGroupConfiguration: v.intersect([
        BoxedBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'If set to "true", the settings for the workgroup override client-side settings. If set to "false" client-side settings are used. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/workgroups-settings-override.html">Workgroup Settings Override Client-Side Settings</a>.',
          ),
        ),
      ]),
      ResultConfigurationUpdates: v.intersect([
        ResultConfigurationUpdatesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The result configuration information about the queries in this workgroup that will be updated. Includes the updated results location and an updated option for encrypting query results.',
          ),
        ),
      ]),
      PublishCloudWatchMetricsEnabled: v.intersect([
        BoxedBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether this workgroup enables publishing metrics to Amazon CloudWatch.',
          ),
        ),
      ]),
      BytesScannedCutoffPerQuery: v.intersect([
        BytesScannedCutoffValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The upper limit (cutoff) for the amount of bytes a single query in a workgroup is allowed to scan.',
          ),
        ),
      ]),
      RemoveBytesScannedCutoffPerQuery: v.intersect([
        BoxedBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates that the data usage control limit per query is removed. <a>WorkGroupConfiguration$BytesScannedCutoffPerQuery</a> ',
          ),
        ),
      ]),
      RequesterPaysEnabled: v.intersect([
        BoxedBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'If set to <code>true</code>, allows members assigned to a workgroup to specify Amazon S3 Requester Pays buckets in queries. If set to <code>false</code>, workgroup members cannot query data from Requester Pays buckets, and queries that retrieve data from Requester Pays buckets cause an error. The default is <code>false</code>. For more information about Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/RequesterPaysBuckets.html">Requester Pays Buckets</a> in the <i>Amazon Simple Storage Service Developer Guide</i>.',
          ),
        ),
      ]),
      EngineVersion: v.intersect([
        EngineVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The engine version requested when a workgroup is updated. After the update, all queries on the workgroup run on the requested engine version. If no value was previously set, the default is Auto. Queries on the <code>AmazonAthenaPreviewFunctionality</code> workgroup run on the preview engine regardless of this setting.',
          ),
        ),
      ]),
      RemoveCustomerContentEncryptionConfiguration: v.intersect([
        BoxedBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Removes content encryption configuration from an Apache Spark-enabled Athena workgroup.',
          ),
        ),
      ]),
      AdditionalConfiguration: v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains a user defined string in JSON format for a Spark-enabled workgroup.',
          ),
        ),
      ]),
      ExecutionRole: v.intersect([
        RoleArnSchema,
        v.pipe(v.any(), v.description('Contains the ARN of the execution role for the workgroup')),
      ]),
      CustomerContentEncryptionConfiguration: CustomerContentEncryptionConfigurationSchema,
      EnableMinimumEncryptionConfiguration: v.intersect([
        BoxedBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Enforces a minimal level of encryption for the workgroup for query and calculation results that are written to Amazon S3. When enabled, workgroup users can set encryption only to the minimum level set by the administrator or higher when they submit queries. This setting does not apply to Spark-enabled workgroups.</p> <p>The <code>EnforceWorkGroupConfiguration</code> setting takes precedence over the <code>EnableMinimumEncryptionConfiguration</code> flag. This means that if <code>EnforceWorkGroupConfiguration</code> is true, the <code>EnableMinimumEncryptionConfiguration</code> flag is ignored, and the workgroup configuration for encryption is used.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The configuration information that will be updated for this workgroup, which includes the location in Amazon S3 where query and calculation results are stored, the encryption option, if any, used for query results, whether the Amazon CloudWatch Metrics are enabled for the workgroup, whether the workgroup settings override the client-side settings, and the data usage limit for the amount of bytes scanned per query, if it is specified.',
  ),
)

export type WorkGroupConfigurationUpdates = v.InferOutput<
  typeof WorkGroupConfigurationUpdatesSchema
>

export const UpdateWorkGroupInputSchema = v.object({
  WorkGroup: v.intersect([
    WorkGroupNameSchema,
    v.pipe(v.any(), v.description('The specified workgroup that will be updated.')),
  ]),
  Description: v.optional(
    v.intersect([
      WorkGroupDescriptionStringSchema,
      v.pipe(v.any(), v.description('The workgroup description.')),
    ]),
  ),
  ConfigurationUpdates: v.optional(
    v.intersect([
      WorkGroupConfigurationUpdatesSchema,
      v.pipe(v.any(), v.description('Contains configuration updates for an Athena SQL workgroup.')),
    ]),
  ),
  State: v.optional(
    v.intersect([
      WorkGroupStateSchema,
      v.pipe(
        v.any(),
        v.description('The workgroup state that will be updated for the given workgroup.'),
      ),
    ]),
  ),
})

export type UpdateWorkGroupInput = v.InferOutput<typeof UpdateWorkGroupInputSchema>

export const KeyStringSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type KeyString = v.InferOutput<typeof KeyStringSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAmazonAthenaBatchGetNamedQueryHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.BatchGetNamedQuery'),
  }),
  json: BatchGetNamedQueryInputSchema,
  response: BatchGetNamedQueryOutputSchema,
})

export const postXAmzTargetAmazonAthenaBatchGetPreparedStatementHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.BatchGetPreparedStatement'),
  }),
  json: BatchGetPreparedStatementInputSchema,
  response: BatchGetPreparedStatementOutputSchema,
})

export const postXAmzTargetAmazonAthenaBatchGetQueryExecutionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.BatchGetQueryExecution'),
  }),
  json: BatchGetQueryExecutionInputSchema,
  response: BatchGetQueryExecutionOutputSchema,
})

export const postXAmzTargetAmazonAthenaCancelCapacityReservationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.CancelCapacityReservation'),
  }),
  json: CancelCapacityReservationInputSchema,
  response: CancelCapacityReservationOutputSchema,
})

export const postXAmzTargetAmazonAthenaCreateCapacityReservationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.CreateCapacityReservation'),
  }),
  json: CreateCapacityReservationInputSchema,
  response: CreateCapacityReservationOutputSchema,
})

export const postXAmzTargetAmazonAthenaCreateDataCatalogHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.CreateDataCatalog'),
  }),
  json: CreateDataCatalogInputSchema,
  response: CreateDataCatalogOutputSchema,
})

export const postXAmzTargetAmazonAthenaCreateNamedQueryHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.CreateNamedQuery'),
  }),
  json: CreateNamedQueryInputSchema,
  response: CreateNamedQueryOutputSchema,
})

export const postXAmzTargetAmazonAthenaCreateNotebookHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.CreateNotebook'),
  }),
  json: CreateNotebookInputSchema,
  response: CreateNotebookOutputSchema,
})

export const postXAmzTargetAmazonAthenaCreatePreparedStatementHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.CreatePreparedStatement'),
  }),
  json: CreatePreparedStatementInputSchema,
  response: CreatePreparedStatementOutputSchema,
})

export const postXAmzTargetAmazonAthenaCreatePresignedNotebookUrlHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.CreatePresignedNotebookUrl'),
  }),
  json: CreatePresignedNotebookUrlRequestSchema,
  response: CreatePresignedNotebookUrlResponseSchema,
})

export const postXAmzTargetAmazonAthenaCreateWorkGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.CreateWorkGroup'),
  }),
  json: CreateWorkGroupInputSchema,
  response: CreateWorkGroupOutputSchema,
})

export const postXAmzTargetAmazonAthenaDeleteCapacityReservationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.DeleteCapacityReservation'),
  }),
  json: DeleteCapacityReservationInputSchema,
  response: DeleteCapacityReservationOutputSchema,
})

export const postXAmzTargetAmazonAthenaDeleteDataCatalogHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.DeleteDataCatalog'),
  }),
  json: DeleteDataCatalogInputSchema,
  response: DeleteDataCatalogOutputSchema,
})

export const postXAmzTargetAmazonAthenaDeleteNamedQueryHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.DeleteNamedQuery'),
  }),
  json: DeleteNamedQueryInputSchema,
  response: DeleteNamedQueryOutputSchema,
})

export const postXAmzTargetAmazonAthenaDeleteNotebookHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.DeleteNotebook'),
  }),
  json: DeleteNotebookInputSchema,
  response: DeleteNotebookOutputSchema,
})

export const postXAmzTargetAmazonAthenaDeletePreparedStatementHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.DeletePreparedStatement'),
  }),
  json: DeletePreparedStatementInputSchema,
  response: DeletePreparedStatementOutputSchema,
})

export const postXAmzTargetAmazonAthenaDeleteWorkGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.DeleteWorkGroup'),
  }),
  json: DeleteWorkGroupInputSchema,
  response: DeleteWorkGroupOutputSchema,
})

export const postXAmzTargetAmazonAthenaExportNotebookHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.ExportNotebook'),
  }),
  json: ExportNotebookInputSchema,
  response: ExportNotebookOutputSchema,
})

export const postXAmzTargetAmazonAthenaGetCalculationExecutionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.GetCalculationExecution'),
  }),
  json: GetCalculationExecutionRequestSchema,
  response: GetCalculationExecutionResponseSchema,
})

export const postXAmzTargetAmazonAthenaGetCalculationExecutionCodeHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.GetCalculationExecutionCode'),
  }),
  json: GetCalculationExecutionCodeRequestSchema,
  response: GetCalculationExecutionCodeResponseSchema,
})

export const postXAmzTargetAmazonAthenaGetCalculationExecutionStatusHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.GetCalculationExecutionStatus'),
  }),
  json: GetCalculationExecutionStatusRequestSchema,
  response: GetCalculationExecutionStatusResponseSchema,
})

export const postXAmzTargetAmazonAthenaGetCapacityAssignmentConfigurationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.GetCapacityAssignmentConfiguration'),
  }),
  json: GetCapacityAssignmentConfigurationInputSchema,
  response: GetCapacityAssignmentConfigurationOutputSchema,
})

export const postXAmzTargetAmazonAthenaGetCapacityReservationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.GetCapacityReservation'),
  }),
  json: GetCapacityReservationInputSchema,
  response: GetCapacityReservationOutputSchema,
})

export const postXAmzTargetAmazonAthenaGetDataCatalogHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.GetDataCatalog'),
  }),
  json: GetDataCatalogInputSchema,
  response: GetDataCatalogOutputSchema,
})

export const postXAmzTargetAmazonAthenaGetDatabaseHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.GetDatabase'),
  }),
  json: GetDatabaseInputSchema,
  response: GetDatabaseOutputSchema,
})

export const postXAmzTargetAmazonAthenaGetNamedQueryHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.GetNamedQuery'),
  }),
  json: GetNamedQueryInputSchema,
  response: GetNamedQueryOutputSchema,
})

export const postXAmzTargetAmazonAthenaGetNotebookMetadataHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.GetNotebookMetadata'),
  }),
  json: GetNotebookMetadataInputSchema,
  response: GetNotebookMetadataOutputSchema,
})

export const postXAmzTargetAmazonAthenaGetPreparedStatementHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.GetPreparedStatement'),
  }),
  json: GetPreparedStatementInputSchema,
  response: GetPreparedStatementOutputSchema,
})

export const postXAmzTargetAmazonAthenaGetQueryExecutionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.GetQueryExecution'),
  }),
  json: GetQueryExecutionInputSchema,
  response: GetQueryExecutionOutputSchema,
})

export const postXAmzTargetAmazonAthenaGetQueryResultsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.GetQueryResults'),
  }),
  json: GetQueryResultsInputSchema,
  response: GetQueryResultsOutputSchema,
})

export const postXAmzTargetAmazonAthenaGetQueryRuntimeStatisticsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.GetQueryRuntimeStatistics'),
  }),
  json: GetQueryRuntimeStatisticsInputSchema,
  response: GetQueryRuntimeStatisticsOutputSchema,
})

export const postXAmzTargetAmazonAthenaGetSessionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.GetSession'),
  }),
  json: GetSessionRequestSchema,
  response: GetSessionResponseSchema,
})

export const postXAmzTargetAmazonAthenaGetSessionStatusHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.GetSessionStatus'),
  }),
  json: GetSessionStatusRequestSchema,
  response: GetSessionStatusResponseSchema,
})

export const postXAmzTargetAmazonAthenaGetTableMetadataHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.GetTableMetadata'),
  }),
  json: GetTableMetadataInputSchema,
  response: GetTableMetadataOutputSchema,
})

export const postXAmzTargetAmazonAthenaGetWorkGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.GetWorkGroup'),
  }),
  json: GetWorkGroupInputSchema,
  response: GetWorkGroupOutputSchema,
})

export const postXAmzTargetAmazonAthenaImportNotebookHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.ImportNotebook'),
  }),
  json: ImportNotebookInputSchema,
  response: ImportNotebookOutputSchema,
})

export const postXAmzTargetAmazonAthenaListApplicationDPUSizesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.ListApplicationDPUSizes'),
  }),
  json: ListApplicationDPUSizesInputSchema,
  response: ListApplicationDPUSizesOutputSchema,
})

export const postXAmzTargetAmazonAthenaListCalculationExecutionsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.ListCalculationExecutions'),
  }),
  json: ListCalculationExecutionsRequestSchema,
  response: ListCalculationExecutionsResponseSchema,
})

export const postXAmzTargetAmazonAthenaListCapacityReservationsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.ListCapacityReservations'),
  }),
  json: ListCapacityReservationsInputSchema,
  response: ListCapacityReservationsOutputSchema,
})

export const postXAmzTargetAmazonAthenaListDataCatalogsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.ListDataCatalogs'),
  }),
  json: ListDataCatalogsInputSchema,
  response: ListDataCatalogsOutputSchema,
})

export const postXAmzTargetAmazonAthenaListDatabasesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.ListDatabases'),
  }),
  json: ListDatabasesInputSchema,
  response: ListDatabasesOutputSchema,
})

export const postXAmzTargetAmazonAthenaListEngineVersionsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.ListEngineVersions'),
  }),
  json: ListEngineVersionsInputSchema,
  response: ListEngineVersionsOutputSchema,
})

export const postXAmzTargetAmazonAthenaListExecutorsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.ListExecutors'),
  }),
  json: ListExecutorsRequestSchema,
  response: ListExecutorsResponseSchema,
})

export const postXAmzTargetAmazonAthenaListNamedQueriesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.ListNamedQueries'),
  }),
  json: ListNamedQueriesInputSchema,
  response: ListNamedQueriesOutputSchema,
})

export const postXAmzTargetAmazonAthenaListNotebookMetadataHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.ListNotebookMetadata'),
  }),
  json: ListNotebookMetadataInputSchema,
  response: ListNotebookMetadataOutputSchema,
})

export const postXAmzTargetAmazonAthenaListNotebookSessionsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.ListNotebookSessions'),
  }),
  json: ListNotebookSessionsRequestSchema,
  response: ListNotebookSessionsResponseSchema,
})

export const postXAmzTargetAmazonAthenaListPreparedStatementsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.ListPreparedStatements'),
  }),
  json: ListPreparedStatementsInputSchema,
  response: ListPreparedStatementsOutputSchema,
})

export const postXAmzTargetAmazonAthenaListQueryExecutionsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.ListQueryExecutions'),
  }),
  json: ListQueryExecutionsInputSchema,
  response: ListQueryExecutionsOutputSchema,
})

export const postXAmzTargetAmazonAthenaListSessionsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.ListSessions'),
  }),
  json: ListSessionsRequestSchema,
  response: ListSessionsResponseSchema,
})

export const postXAmzTargetAmazonAthenaListTableMetadataHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.ListTableMetadata'),
  }),
  json: ListTableMetadataInputSchema,
  response: ListTableMetadataOutputSchema,
})

export const postXAmzTargetAmazonAthenaListTagsForResourceHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.ListTagsForResource'),
  }),
  json: ListTagsForResourceInputSchema,
  response: ListTagsForResourceOutputSchema,
})

export const postXAmzTargetAmazonAthenaListWorkGroupsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.ListWorkGroups'),
  }),
  json: ListWorkGroupsInputSchema,
  response: ListWorkGroupsOutputSchema,
})

export const postXAmzTargetAmazonAthenaPutCapacityAssignmentConfigurationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.PutCapacityAssignmentConfiguration'),
  }),
  json: PutCapacityAssignmentConfigurationInputSchema,
  response: PutCapacityAssignmentConfigurationOutputSchema,
})

export const postXAmzTargetAmazonAthenaStartCalculationExecutionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.StartCalculationExecution'),
  }),
  json: StartCalculationExecutionRequestSchema,
  response: StartCalculationExecutionResponseSchema,
})

export const postXAmzTargetAmazonAthenaStartQueryExecutionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.StartQueryExecution'),
  }),
  json: StartQueryExecutionInputSchema,
  response: StartQueryExecutionOutputSchema,
})

export const postXAmzTargetAmazonAthenaStartSessionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.StartSession'),
  }),
  json: StartSessionRequestSchema,
  response: StartSessionResponseSchema,
})

export const postXAmzTargetAmazonAthenaStopCalculationExecutionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.StopCalculationExecution'),
  }),
  json: StopCalculationExecutionRequestSchema,
  response: StopCalculationExecutionResponseSchema,
})

export const postXAmzTargetAmazonAthenaStopQueryExecutionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.StopQueryExecution'),
  }),
  json: StopQueryExecutionInputSchema,
  response: StopQueryExecutionOutputSchema,
})

export const postXAmzTargetAmazonAthenaTagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.TagResource'),
  }),
  json: TagResourceInputSchema,
  response: TagResourceOutputSchema,
})

export const postXAmzTargetAmazonAthenaTerminateSessionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.TerminateSession'),
  }),
  json: TerminateSessionRequestSchema,
  response: TerminateSessionResponseSchema,
})

export const postXAmzTargetAmazonAthenaUntagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.UntagResource'),
  }),
  json: UntagResourceInputSchema,
  response: UntagResourceOutputSchema,
})

export const postXAmzTargetAmazonAthenaUpdateCapacityReservationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.UpdateCapacityReservation'),
  }),
  json: UpdateCapacityReservationInputSchema,
  response: UpdateCapacityReservationOutputSchema,
})

export const postXAmzTargetAmazonAthenaUpdateDataCatalogHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.UpdateDataCatalog'),
  }),
  json: UpdateDataCatalogInputSchema,
  response: UpdateDataCatalogOutputSchema,
})

export const postXAmzTargetAmazonAthenaUpdateNamedQueryHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.UpdateNamedQuery'),
  }),
  json: UpdateNamedQueryInputSchema,
  response: UpdateNamedQueryOutputSchema,
})

export const postXAmzTargetAmazonAthenaUpdateNotebookHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.UpdateNotebook'),
  }),
  json: UpdateNotebookInputSchema,
  response: UpdateNotebookOutputSchema,
})

export const postXAmzTargetAmazonAthenaUpdateNotebookMetadataHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.UpdateNotebookMetadata'),
  }),
  json: UpdateNotebookMetadataInputSchema,
  response: UpdateNotebookMetadataOutputSchema,
})

export const postXAmzTargetAmazonAthenaUpdatePreparedStatementHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.UpdatePreparedStatement'),
  }),
  json: UpdatePreparedStatementInputSchema,
  response: UpdatePreparedStatementOutputSchema,
})

export const postXAmzTargetAmazonAthenaUpdateWorkGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AmazonAthena.UpdateWorkGroup'),
  }),
  json: UpdateWorkGroupInputSchema,
  response: UpdateWorkGroupOutputSchema,
})
