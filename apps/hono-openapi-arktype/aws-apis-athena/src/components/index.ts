import { resolver } from 'hono-openapi'
import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const NameStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'NameString' })

export type NameString = typeof NameStringSchema.infer

export const DescriptionStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'DescriptionString' })

export type DescriptionString = typeof DescriptionStringSchema.infer

export const DatabaseStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'DatabaseString' })

export type DatabaseString = typeof DatabaseStringSchema.infer

export const QueryStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 262144 || ctx.mustBe('at most 262144 characters'))
  .configure({ ref: 'QueryString' })

export type QueryString = typeof QueryStringSchema.infer

export const NamedQueryIdSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'NamedQueryId' })

export type NamedQueryId = typeof NamedQueryIdSchema.infer

export const WorkGroupNameSchema = type('string')
  .and(/[a-zA-Z0-9._-]{1,128}/)
  .configure({ ref: 'WorkGroupName' })

export type WorkGroupName = typeof WorkGroupNameSchema.infer

export const NamedQuerySchema = type({
  Name: type(NameStringSchema).and(type('unknown').describe('The query name.')),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('The query description.'),
  ),
  Database: type(DatabaseStringSchema).and(
    type('unknown').describe('The database to which the query belongs.'),
  ),
  QueryString: type(QueryStringSchema).and(
    type('unknown').describe('The SQL statements that make up the query.'),
  ),
  'NamedQueryId?': type(NamedQueryIdSchema).and(
    type('unknown').describe('The unique identifier of the query.'),
  ),
  'WorkGroup?': type(WorkGroupNameSchema).and(
    type('unknown').describe('The name of the workgroup that contains the named query.'),
  ),
})
  .describe(
    'A query, where <code>QueryString</code> contains the SQL statements that make up the query.',
  )
  .configure({ ref: 'NamedQuery' })

export type NamedQuery = typeof NamedQuerySchema.infer

export const NamedQueryListSchema = type(NamedQuerySchema)
  .array()
  .configure({ ref: 'NamedQueryList' })

export type NamedQueryList = typeof NamedQueryListSchema.infer

export const ErrorCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .describe(
    'The error code returned when the query execution failed to process, or when the processing request for the named query failed.',
  )
  .configure({ ref: 'ErrorCode' })

export type ErrorCode = typeof ErrorCodeSchema.infer

export const ErrorMessageSchema = type('string').configure({ ref: 'ErrorMessage' })

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const UnprocessedNamedQueryIdSchema = type({
  'NamedQueryId?': type(NamedQueryIdSchema).and(
    type('unknown').describe('The unique identifier of the named query.'),
  ),
  'ErrorCode?': type(ErrorCodeSchema).and(
    type('unknown').describe(
      'The error code returned when the processing request for the named query failed, if applicable.',
    ),
  ),
  'ErrorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe(
      'The error message returned when the processing request for the named query failed, if applicable.',
    ),
  ),
})
  .describe('Information about a named query ID that could not be processed.')
  .configure({ ref: 'UnprocessedNamedQueryId' })

export type UnprocessedNamedQueryId = typeof UnprocessedNamedQueryIdSchema.infer

export const UnprocessedNamedQueryIdListSchema = type(UnprocessedNamedQueryIdSchema)
  .array()
  .configure({ ref: 'UnprocessedNamedQueryIdList' })

export type UnprocessedNamedQueryIdList = typeof UnprocessedNamedQueryIdListSchema.infer

export const BatchGetNamedQueryOutputSchema = type({
  'NamedQueries?': type(NamedQueryListSchema).and(
    type('unknown').describe('Information about the named query IDs submitted.'),
  ),
  'UnprocessedNamedQueryIds?': type(UnprocessedNamedQueryIdListSchema).and(
    type('unknown').describe('Information about provided query IDs.'),
  ),
}).configure({ ref: 'BatchGetNamedQueryOutput' })

export type BatchGetNamedQueryOutput = typeof BatchGetNamedQueryOutputSchema.infer

export const NamedQueryIdListSchema = type(type(NamedQueryIdSchema).array())
  .and(type('1 <= unknown[] <= 50'))
  .configure({ ref: 'NamedQueryIdList' })

export type NamedQueryIdList = typeof NamedQueryIdListSchema.infer

export const BatchGetNamedQueryInputSchema = type({
  NamedQueryIds: type(NamedQueryIdListSchema).and(
    type('unknown').describe('An array of query IDs.'),
  ),
})
  .describe('Contains an array of named query IDs.')
  .configure({ ref: 'BatchGetNamedQueryInput' })

export type BatchGetNamedQueryInput = typeof BatchGetNamedQueryInputSchema.infer

export const InternalServerExceptionSchema = type('unknown').configure({
  ref: 'InternalServerException',
})

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const InvalidRequestExceptionSchema = type('unknown').configure({
  ref: 'InvalidRequestException',
})

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const StatementNameSchema = type('string')
  .and(/[a-zA-Z_][a-zA-Z0-9_@:]{1,256}/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'StatementName' })

export type StatementName = typeof StatementNameSchema.infer

export const DateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'Date' })

export type Date = typeof DateSchema.infer

export const PreparedStatementSchema = type({
  'StatementName?': type(StatementNameSchema).and(
    type('unknown').describe('The name of the prepared statement.'),
  ),
  'QueryStatement?': type(QueryStringSchema).and(
    type('unknown').describe('The query string for the prepared statement.'),
  ),
  'WorkGroupName?': type(WorkGroupNameSchema).and(
    type('unknown').describe('The name of the workgroup to which the prepared statement belongs.'),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('The description of the prepared statement.'),
  ),
  'LastModifiedTime?': type(DateSchema).and(
    type('unknown').describe('The last modified time of the prepared statement.'),
  ),
})
  .describe('A prepared SQL statement for use with Athena.')
  .configure({ ref: 'PreparedStatement' })

export type PreparedStatement = typeof PreparedStatementSchema.infer

export const PreparedStatementDetailsListSchema = type(PreparedStatementSchema)
  .array()
  .configure({ ref: 'PreparedStatementDetailsList' })

export type PreparedStatementDetailsList = typeof PreparedStatementDetailsListSchema.infer

export const UnprocessedPreparedStatementNameSchema = type({
  'StatementName?': type(StatementNameSchema).and(
    type('unknown').describe(
      'The name of a prepared statement that could not be returned due to an error.',
    ),
  ),
  'ErrorCode?': type(ErrorCodeSchema).and(
    type('unknown').describe(
      'The error code returned when the request for the prepared statement failed.',
    ),
  ),
  'ErrorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe(
      '<p>The error message containing the reason why the prepared statement could not be returned. The following error messages are possible:</p> <ul> <li> <p> <code>INVALID_INPUT</code> - The name of the prepared statement that was provided is not valid (for example, the name is too long).</p> </li> <li> <p> <code>STATEMENT_NOT_FOUND</code> - A prepared statement with the name provided could not be found.</p> </li> <li> <p> <code>UNAUTHORIZED</code> - The requester does not have permission to access the workgroup that contains the prepared statement.</p> </li> </ul>',
    ),
  ),
})
  .describe('The name of a prepared statement that could not be returned.')
  .configure({ ref: 'UnprocessedPreparedStatementName' })

export type UnprocessedPreparedStatementName = typeof UnprocessedPreparedStatementNameSchema.infer

export const UnprocessedPreparedStatementNameListSchema = type(
  UnprocessedPreparedStatementNameSchema,
)
  .array()
  .configure({ ref: 'UnprocessedPreparedStatementNameList' })

export type UnprocessedPreparedStatementNameList =
  typeof UnprocessedPreparedStatementNameListSchema.infer

export const BatchGetPreparedStatementOutputSchema = type({
  'PreparedStatements?': type(PreparedStatementDetailsListSchema).and(
    type('unknown').describe('The list of prepared statements returned.'),
  ),
  'UnprocessedPreparedStatementNames?': type(UnprocessedPreparedStatementNameListSchema).and(
    type('unknown').describe(
      'A list of one or more prepared statements that were requested but could not be returned.',
    ),
  ),
}).configure({ ref: 'BatchGetPreparedStatementOutput' })

export type BatchGetPreparedStatementOutput = typeof BatchGetPreparedStatementOutputSchema.infer

export const PreparedStatementNameListSchema = type(StatementNameSchema)
  .array()
  .configure({ ref: 'PreparedStatementNameList' })

export type PreparedStatementNameList = typeof PreparedStatementNameListSchema.infer

export const BatchGetPreparedStatementInputSchema = type({
  PreparedStatementNames: type(PreparedStatementNameListSchema).and(
    type('unknown').describe('A list of prepared statement names to return.'),
  ),
  WorkGroup: type(WorkGroupNameSchema).and(
    type('unknown').describe('The name of the workgroup to which the prepared statements belong.'),
  ),
}).configure({ ref: 'BatchGetPreparedStatementInput' })

export type BatchGetPreparedStatementInput = typeof BatchGetPreparedStatementInputSchema.infer

export const QueryExecutionIdSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'QueryExecutionId' })

export type QueryExecutionId = typeof QueryExecutionIdSchema.infer

export const StatementTypeSchema = type("'DDL' | 'DML' | 'UTILITY'").configure({
  ref: 'StatementType',
})

export type StatementType = typeof StatementTypeSchema.infer

export const ResultOutputLocationSchema = type('string').configure({ ref: 'ResultOutputLocation' })

export type ResultOutputLocation = typeof ResultOutputLocationSchema.infer

export const EncryptionOptionSchema = type("'SSE_S3' | 'SSE_KMS' | 'CSE_KMS'").configure({
  ref: 'EncryptionOption',
})

export type EncryptionOption = typeof EncryptionOptionSchema.infer

export const StringSchema = type('string').configure({ ref: 'String' })

export type String = typeof StringSchema.infer

export const EncryptionConfigurationSchema = type({
  EncryptionOption: type(EncryptionOptionSchema).and(
    type('unknown').describe(
      "<p>Indicates whether Amazon S3 server-side encryption with Amazon S3-managed keys (<code>SSE_S3</code>), server-side encryption with KMS-managed keys (<code>SSE_KMS</code>), or client-side encryption with KMS-managed keys (<code>CSE_KMS</code>) is used.</p> <p>If a query runs in a workgroup and the workgroup overrides client-side settings, then the workgroup's setting for encryption is used. It specifies whether query results must be encrypted, for all queries that run in this workgroup. </p>",
    ),
  ),
  'KmsKey?': type(StringSchema).and(
    type('unknown').describe(
      'For <code>SSE_KMS</code> and <code>CSE_KMS</code>, this is the KMS key ARN or ID.',
    ),
  ),
})
  .describe(
    'If query and calculation results are encrypted in Amazon S3, indicates the encryption option used (for example, <code>SSE_KMS</code> or <code>CSE_KMS</code>) and key information.',
  )
  .configure({ ref: 'EncryptionConfiguration' })

export type EncryptionConfiguration = typeof EncryptionConfigurationSchema.infer

export const AwsAccountIdSchema = type('string')
  .and(/^[0-9]+$/)
  .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
  .configure({ ref: 'AwsAccountId' })

export type AwsAccountId = typeof AwsAccountIdSchema.infer

export const S3AclOptionSchema = type("'BUCKET_OWNER_FULL_CONTROL'").configure({
  ref: 'S3AclOption',
})

export type S3AclOption = typeof S3AclOptionSchema.infer

export const AclConfigurationSchema = type({
  S3AclOption: type(S3AclOptionSchema).and(
    type('unknown').describe(
      'The Amazon S3 canned ACL that Athena should specify when storing query results. Currently the only supported canned ACL is <code>BUCKET_OWNER_FULL_CONTROL</code>. If a query runs in a workgroup and the workgroup overrides client-side settings, then the Amazon S3 canned ACL specified in the workgroup\'s settings is used for all queries that run in the workgroup. For more information about Amazon S3 canned ACLs, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/acl-overview.html#canned-acl">Canned ACL</a> in the <i>Amazon S3 User Guide</i>.',
    ),
  ),
})
  .describe(
    'Indicates that an Amazon S3 canned ACL should be set to control ownership of stored query results. When Athena stores query results in Amazon S3, the canned ACL is set with the <code>x-amz-acl</code> request header. For more information about S3 Object Ownership, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/about-object-ownership.html#object-ownership-overview">Object Ownership settings</a> in the <i>Amazon S3 User Guide</i>.',
  )
  .configure({ ref: 'AclConfiguration' })

export type AclConfiguration = typeof AclConfigurationSchema.infer

export const ResultConfigurationSchema = type({
  'OutputLocation?': type(ResultOutputLocationSchema).and(
    type('unknown').describe(
      'The location in Amazon S3 where your query and calculation results are stored, such as <code>s3://path/to/query/bucket/</code>. To run the query, you must specify the query results location using one of the ways: either for individual queries using either this setting (client-side), or in the workgroup, using <a>WorkGroupConfiguration</a>. If none of them is set, Athena issues an error that no output location is provided. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/querying.html">Working with query results, recent queries, and output files</a>. If workgroup settings override client-side settings, then the query uses the settings specified for the workgroup. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a>.',
    ),
  ),
  'EncryptionConfiguration?': type(EncryptionConfigurationSchema).and(
    type('unknown').describe(
      'If query and calculation results are encrypted in Amazon S3, indicates the encryption option used (for example, <code>SSE_KMS</code> or <code>CSE_KMS</code>) and key information. This is a client-side setting. If workgroup settings override client-side settings, then the query uses the encryption configuration that is specified for the workgroup, and also uses the location for storing query results specified in the workgroup. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a> and <a href="https://docs.aws.amazon.com/athena/latest/ug/workgroups-settings-override.html">Workgroup Settings Override Client-Side Settings</a>.',
    ),
  ),
  'ExpectedBucketOwner?': type(AwsAccountIdSchema).and(
    type('unknown').describe(
      '<p>The Amazon Web Services account ID that you expect to be the owner of the Amazon S3 bucket specified by <a>ResultConfiguration$OutputLocation</a>. If set, Athena uses the value for <code>ExpectedBucketOwner</code> when it makes Amazon S3 calls to your specified output location. If the <code>ExpectedBucketOwner</code> Amazon Web Services account ID does not match the actual owner of the Amazon S3 bucket, the call fails with a permissions error.</p> <p>This is a client-side setting. If workgroup settings override client-side settings, then the query uses the <code>ExpectedBucketOwner</code> setting that is specified for the workgroup, and also uses the location for storing query results specified in the workgroup. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a> and <a href="https://docs.aws.amazon.com/athena/latest/ug/workgroups-settings-override.html">Workgroup Settings Override Client-Side Settings</a>.</p>',
    ),
  ),
  'AclConfiguration?': type(AclConfigurationSchema).and(
    type('unknown').describe(
      'Indicates that an Amazon S3 canned ACL should be set to control ownership of stored query results. Currently the only supported canned ACL is <code>BUCKET_OWNER_FULL_CONTROL</code>. This is a client-side setting. If workgroup settings override client-side settings, then the query uses the ACL configuration that is specified for the workgroup, and also uses the location for storing query results specified in the workgroup. For more information, see <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a> and <a href="https://docs.aws.amazon.com/athena/latest/ug/workgroups-settings-override.html">Workgroup Settings Override Client-Side Settings</a>.',
    ),
  ),
})
  .describe(
    'The location in Amazon S3 where query and calculation results are stored and the encryption option, if any, used for query and calculation results. These are known as "client-side settings". If workgroup settings override client-side settings, then the query uses the workgroup settings.',
  )
  .configure({ ref: 'ResultConfiguration' })

export type ResultConfiguration = typeof ResultConfigurationSchema.infer

export const BooleanSchema = type('boolean').configure({ ref: 'Boolean' })

export type Boolean = typeof BooleanSchema.infer

export const AgeSchema = type('number.integer >= 0 & number.integer <= 10080').configure({
  ref: 'Age',
})

export type Age = typeof AgeSchema.infer

export const ResultReuseByAgeConfigurationSchema = type({
  Enabled: type(BooleanSchema).and(
    type('unknown').describe(
      'True if previous query results can be reused when the query is run; otherwise, false. The default is false.',
    ),
  ),
  'MaxAgeInMinutes?': type(AgeSchema).and(
    type('unknown').describe(
      'Specifies, in minutes, the maximum age of a previous query result that Athena should consider for reuse. The default is 60.',
    ),
  ),
})
  .describe('Specifies whether previous query results are reused, and if so, their maximum age.')
  .configure({ ref: 'ResultReuseByAgeConfiguration' })

export type ResultReuseByAgeConfiguration = typeof ResultReuseByAgeConfigurationSchema.infer

export const ResultReuseConfigurationSchema = type({
  'ResultReuseByAgeConfiguration?': type(ResultReuseByAgeConfigurationSchema).and(
    type('unknown').describe(
      'Specifies whether previous query results are reused, and if so, their maximum age.',
    ),
  ),
})
  .describe('Specifies the query result reuse behavior for the query.')
  .configure({ ref: 'ResultReuseConfiguration' })

export type ResultReuseConfiguration = typeof ResultReuseConfigurationSchema.infer

export const CatalogNameStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'CatalogNameString' })

export type CatalogNameString = typeof CatalogNameStringSchema.infer

export const QueryExecutionContextSchema = type({
  'Database?': type(DatabaseStringSchema).and(
    type('unknown').describe(
      'The name of the database used in the query execution. The database must exist in the catalog.',
    ),
  ),
  'Catalog?': type(CatalogNameStringSchema).and(
    type('unknown').describe('The name of the data catalog used in the query execution.'),
  ),
})
  .describe('The database and data catalog context in which the query execution occurs.')
  .configure({ ref: 'QueryExecutionContext' })

export type QueryExecutionContext = typeof QueryExecutionContextSchema.infer

export const QueryExecutionStateSchema = type(
  "'QUEUED' | 'RUNNING' | 'SUCCEEDED' | 'FAILED' | 'CANCELLED'",
).configure({ ref: 'QueryExecutionState' })

export type QueryExecutionState = typeof QueryExecutionStateSchema.infer

export const ErrorCategorySchema = type('number.integer >= 1 & number.integer <= 3').configure({
  ref: 'ErrorCategory',
})

export type ErrorCategory = typeof ErrorCategorySchema.infer

export const ErrorTypeSchema = type('number.integer >= 0 & number.integer <= 9999').configure({
  ref: 'ErrorType',
})

export type ErrorType = typeof ErrorTypeSchema.infer

export const AthenaErrorSchema = type({
  'ErrorCategory?': type(ErrorCategorySchema).and(
    type('unknown').describe(
      '<p>An integer value that specifies the category of a query failure error. The following list shows the category for each integer value.</p> <p> <b>1</b> - System</p> <p> <b>2</b> - User</p> <p> <b>3</b> - Other</p>',
    ),
  ),
  'ErrorType?': type(ErrorTypeSchema).and(
    type('unknown').describe(
      'An integer value that provides specific information about an Athena query error. For the meaning of specific values, see the <a href="https://docs.aws.amazon.com/athena/latest/ug/error-reference.html#error-reference-error-type-reference">Error Type Reference</a> in the <i>Amazon Athena User Guide</i>.',
    ),
  ),
  'Retryable?': type(BooleanSchema).and(
    type('unknown').describe('True if the query might succeed if resubmitted.'),
  ),
  'ErrorMessage?': type(StringSchema).and(
    type('unknown').describe('Contains a short description of the error that occurred.'),
  ),
})
  .describe(
    'Provides information about an Athena query error. The <code>AthenaError</code> feature provides standardized error information to help you understand failed queries and take steps after a query failure occurs. <code>AthenaError</code> includes an <code>ErrorCategory</code> field that specifies whether the cause of the failed query is due to system error, user error, or other error.',
  )
  .configure({ ref: 'AthenaError' })

export type AthenaError = typeof AthenaErrorSchema.infer

export const QueryExecutionStatusSchema = type({
  'State?': type(QueryExecutionStateSchema).and(
    type('unknown').describe(
      '<p>The state of query execution. <code>QUEUED</code> indicates that the query has been submitted to the service, and Athena will execute the query as soon as resources are available. <code>RUNNING</code> indicates that the query is in execution phase. <code>SUCCEEDED</code> indicates that the query completed without errors. <code>FAILED</code> indicates that the query experienced an error and did not complete processing. <code>CANCELLED</code> indicates that a user input interrupted query execution.</p> <note> <p>Athena automatically retries your queries in cases of certain transient errors. As a result, you may see the query state transition from <code>RUNNING</code> or <code>FAILED</code> to <code>QUEUED</code>. </p> </note>',
    ),
  ),
  'StateChangeReason?': type(StringSchema).and(
    type('unknown').describe('Further detail about the status of the query.'),
  ),
  'SubmissionDateTime?': type(DateSchema).and(
    type('unknown').describe('The date and time that the query was submitted.'),
  ),
  'CompletionDateTime?': type(DateSchema).and(
    type('unknown').describe('The date and time that the query completed.'),
  ),
  'AthenaError?': type(AthenaErrorSchema).and(
    type('unknown').describe('Provides information about an Athena query error.'),
  ),
})
  .describe(
    'The completion date, current state, submission time, and state change reason (if applicable) for the query execution.',
  )
  .configure({ ref: 'QueryExecutionStatus' })

export type QueryExecutionStatus = typeof QueryExecutionStatusSchema.infer

export const LongSchema = type('number.integer').configure({ ref: 'Long' })

export type Long = typeof LongSchema.infer

export const ResultReuseInformationSchema = type({
  ReusedPreviousResult: type(BooleanSchema).and(
    type('unknown').describe(
      'True if a previous query result was reused; false if the result was generated from a new run of the query.',
    ),
  ),
})
  .describe('Contains information about whether the result of a previous query was reused.')
  .configure({ ref: 'ResultReuseInformation' })

export type ResultReuseInformation = typeof ResultReuseInformationSchema.infer

export const QueryExecutionStatisticsSchema = type({
  'EngineExecutionTimeInMillis?': type(LongSchema).and(
    type('unknown').describe('The number of milliseconds that the query took to execute.'),
  ),
  'DataScannedInBytes?': type(LongSchema).and(
    type('unknown').describe('The number of bytes in the data that was queried.'),
  ),
  'DataManifestLocation?': type(StringSchema).and(
    type('unknown').describe(
      'The location and file name of a data manifest file. The manifest file is saved to the Athena query results location in Amazon S3. The manifest file tracks files that the query wrote to Amazon S3. If the query fails, the manifest file also tracks files that the query intended to write. The manifest is useful for identifying orphaned files resulting from a failed query. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/querying.html">Working with Query Results, Output Files, and Query History</a> in the <i>Amazon Athena User Guide</i>.',
    ),
  ),
  'TotalExecutionTimeInMillis?': type(LongSchema).and(
    type('unknown').describe('The number of milliseconds that Athena took to run the query.'),
  ),
  'QueryQueueTimeInMillis?': type(LongSchema).and(
    type('unknown').describe(
      'The number of milliseconds that the query was in your query queue waiting for resources. Note that if transient errors occur, Athena might automatically add the query back to the queue.',
    ),
  ),
  'QueryPlanningTimeInMillis?': type(LongSchema).and(
    type('unknown').describe(
      'The number of milliseconds that Athena took to plan the query processing flow. This includes the time spent retrieving table partitions from the data source. Note that because the query engine performs the query planning, query planning time is a subset of engine processing time.',
    ),
  ),
  'ServiceProcessingTimeInMillis?': type(LongSchema).and(
    type('unknown').describe(
      'The number of milliseconds that Athena took to finalize and publish the query results after the query engine finished running the query.',
    ),
  ),
  'ResultReuseInformation?': type(ResultReuseInformationSchema).and(
    type('unknown').describe(
      'Contains information about whether previous query results were reused for the query.',
    ),
  ),
})
  .describe(
    'The amount of data scanned during the query execution and the amount of time that it took to execute, and the type of statement that was run.',
  )
  .configure({ ref: 'QueryExecutionStatistics' })

export type QueryExecutionStatistics = typeof QueryExecutionStatisticsSchema.infer

export const EngineVersionSchema = type({
  'SelectedEngineVersion?': type(NameStringSchema).and(
    type('unknown').describe(
      'The engine version requested by the user. Possible values are determined by the output of <code>ListEngineVersions</code>, including AUTO. The default is AUTO.',
    ),
  ),
  'EffectiveEngineVersion?': type(NameStringSchema).and(
    type('unknown').describe(
      'Read only. The engine version on which the query runs. If the user requests a valid engine version other than Auto, the effective engine version is the same as the engine version that the user requested. If the user requests Auto, the effective engine version is chosen by Athena. When a request to update the engine version is made by a <code>CreateWorkGroup</code> or <code>UpdateWorkGroup</code> operation, the <code>EffectiveEngineVersion</code> field is ignored.',
    ),
  ),
})
  .describe(
    'The Athena engine version for running queries, or the PySpark engine version for running sessions.',
  )
  .configure({ ref: 'EngineVersion' })

export type EngineVersion = typeof EngineVersionSchema.infer

export const ExecutionParameterSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'ExecutionParameter' })

export type ExecutionParameter = typeof ExecutionParameterSchema.infer

export const ExecutionParametersSchema = type(type(ExecutionParameterSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'ExecutionParameters' })

export type ExecutionParameters = typeof ExecutionParametersSchema.infer

export const QueryExecutionSchema = type({
  'QueryExecutionId?': type(QueryExecutionIdSchema).and(
    type('unknown').describe('The unique identifier for each query execution.'),
  ),
  'Query?': type(QueryStringSchema).and(
    type('unknown').describe('The SQL query statements which the query execution ran.'),
  ),
  'StatementType?': type(StatementTypeSchema).and(
    type('unknown').describe(
      'The type of query statement that was run. <code>DDL</code> indicates DDL query statements. <code>DML</code> indicates DML (Data Manipulation Language) query statements, such as <code>CREATE TABLE AS SELECT</code>. <code>UTILITY</code> indicates query statements other than DDL and DML, such as <code>SHOW CREATE TABLE</code>, or <code>DESCRIBE TABLE</code>.',
    ),
  ),
  'ResultConfiguration?': type(ResultConfigurationSchema).and(
    type('unknown').describe(
      'The location in Amazon S3 where query and calculation results are stored and the encryption option, if any, used for query results. These are known as "client-side settings". If workgroup settings override client-side settings, then the query uses the location for the query results and the encryption configuration that are specified for the workgroup.',
    ),
  ),
  'ResultReuseConfiguration?': type(ResultReuseConfigurationSchema).and(
    type('unknown').describe(
      'Specifies the query result reuse behavior that was used for the query.',
    ),
  ),
  'QueryExecutionContext?': type(QueryExecutionContextSchema).and(
    type('unknown').describe('The database in which the query execution occurred.'),
  ),
  'Status?': type(QueryExecutionStatusSchema).and(
    type('unknown').describe(
      'The completion date, current state, submission time, and state change reason (if applicable) for the query execution.',
    ),
  ),
  'Statistics?': type(QueryExecutionStatisticsSchema).and(
    type('unknown').describe(
      'Query execution statistics, such as the amount of data scanned, the amount of time that the query took to process, and the type of statement that was run.',
    ),
  ),
  'WorkGroup?': type(WorkGroupNameSchema).and(
    type('unknown').describe('The name of the workgroup in which the query ran.'),
  ),
  'EngineVersion?': type(EngineVersionSchema).and(
    type('unknown').describe('The engine version that executed the query.'),
  ),
  'ExecutionParameters?': type(ExecutionParametersSchema).and(
    type('unknown').describe(
      'A list of values for the parameters in a query. The values are applied sequentially to the parameters in the query in the order in which the parameters occur. The list of parameters is not returned in the response.',
    ),
  ),
  'SubstatementType?': type(StringSchema).and(
    type('unknown').describe('The kind of query statement that was run.'),
  ),
})
  .describe('Information about a single instance of a query execution.')
  .configure({ ref: 'QueryExecution' })

export type QueryExecution = typeof QueryExecutionSchema.infer

export const QueryExecutionListSchema = type(QueryExecutionSchema)
  .array()
  .configure({ ref: 'QueryExecutionList' })

export type QueryExecutionList = typeof QueryExecutionListSchema.infer

export const UnprocessedQueryExecutionIdSchema = type({
  'QueryExecutionId?': type(QueryExecutionIdSchema).and(
    type('unknown').describe('The unique identifier of the query execution.'),
  ),
  'ErrorCode?': type(ErrorCodeSchema).and(
    type('unknown').describe(
      'The error code returned when the query execution failed to process, if applicable.',
    ),
  ),
  'ErrorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe(
      'The error message returned when the query execution failed to process, if applicable.',
    ),
  ),
})
  .describe('Describes a query execution that failed to process.')
  .configure({ ref: 'UnprocessedQueryExecutionId' })

export type UnprocessedQueryExecutionId = typeof UnprocessedQueryExecutionIdSchema.infer

export const UnprocessedQueryExecutionIdListSchema = type(UnprocessedQueryExecutionIdSchema)
  .array()
  .configure({ ref: 'UnprocessedQueryExecutionIdList' })

export type UnprocessedQueryExecutionIdList = typeof UnprocessedQueryExecutionIdListSchema.infer

export const BatchGetQueryExecutionOutputSchema = type({
  'QueryExecutions?': type(QueryExecutionListSchema).and(
    type('unknown').describe('Information about a query execution.'),
  ),
  'UnprocessedQueryExecutionIds?': type(UnprocessedQueryExecutionIdListSchema).and(
    type('unknown').describe('Information about the query executions that failed to run.'),
  ),
}).configure({ ref: 'BatchGetQueryExecutionOutput' })

export type BatchGetQueryExecutionOutput = typeof BatchGetQueryExecutionOutputSchema.infer

export const QueryExecutionIdListSchema = type(type(QueryExecutionIdSchema).array())
  .and(type('1 <= unknown[] <= 50'))
  .configure({ ref: 'QueryExecutionIdList' })

export type QueryExecutionIdList = typeof QueryExecutionIdListSchema.infer

export const BatchGetQueryExecutionInputSchema = type({
  QueryExecutionIds: type(QueryExecutionIdListSchema).and(
    type('unknown').describe('An array of query execution IDs.'),
  ),
})
  .describe('Contains an array of query execution IDs.')
  .configure({ ref: 'BatchGetQueryExecutionInput' })

export type BatchGetQueryExecutionInput = typeof BatchGetQueryExecutionInputSchema.infer

export const CancelCapacityReservationOutputSchema = type({}).configure({
  ref: 'CancelCapacityReservationOutput',
})

export type CancelCapacityReservationOutput = typeof CancelCapacityReservationOutputSchema.infer

export const CapacityReservationNameSchema = type('string')
  .and(/[a-zA-Z0-9._-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'CapacityReservationName' })

export type CapacityReservationName = typeof CapacityReservationNameSchema.infer

export const CancelCapacityReservationInputSchema = type({
  Name: type(CapacityReservationNameSchema).and(
    type('unknown').describe('The name of the capacity reservation to cancel.'),
  ),
}).configure({ ref: 'CancelCapacityReservationInput' })

export type CancelCapacityReservationInput = typeof CancelCapacityReservationInputSchema.infer

export const CreateCapacityReservationOutputSchema = type({}).configure({
  ref: 'CreateCapacityReservationOutput',
})

export type CreateCapacityReservationOutput = typeof CreateCapacityReservationOutputSchema.infer

export const TargetDpusIntegerSchema = type('number.integer >= 24').configure({
  ref: 'TargetDpusInteger',
})

export type TargetDpusInteger = typeof TargetDpusIntegerSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'TagKey' })

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'TagValue' })

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  'Key?': type(TagKeySchema).and(
    type('unknown').describe(
      'A tag key. The tag key length is from 1 to 128 Unicode characters in UTF-8. You can use letters and numbers representable in UTF-8, and the following characters: + - = . _ : / @. Tag keys are case-sensitive and must be unique per resource. ',
    ),
  ),
  'Value?': type(TagValueSchema).and(
    type('unknown').describe(
      'A tag value. The tag value length is from 0 to 256 Unicode characters in UTF-8. You can use letters and numbers representable in UTF-8, and the following characters: + - = . _ : / @. Tag values are case-sensitive. ',
    ),
  ),
})
  .describe(
    'A label that you assign to a resource. Athena resources include workgroups, data catalogs, and capacity reservations. Each tag consists of a key and an optional value, both of which you define. For example, you can use tags to categorize Athena resources by purpose, owner, or environment. Use a consistent set of tag keys to make it easier to search and filter the resources in your account. For best practices, see <a href="https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html">Tagging Best Practices</a>. Tag keys can be from 1 to 128 UTF-8 Unicode characters, and tag values can be from 0 to 256 UTF-8 Unicode characters. Tags can use letters and numbers representable in UTF-8, and the following characters: + - = . _ : / @. Tag keys and values are case-sensitive. Tag keys must be unique per resource. If you specify more than one tag, separate them by commas. ',
  )
  .configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(TagSchema).array().configure({ ref: 'TagList' })

export type TagList = typeof TagListSchema.infer

export const CreateCapacityReservationInputSchema = type({
  TargetDpus: type(TargetDpusIntegerSchema).and(
    type('unknown').describe('The number of requested data processing units.'),
  ),
  Name: type(CapacityReservationNameSchema).and(
    type('unknown').describe('The name of the capacity reservation to create.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags for the capacity reservation.'),
  ),
}).configure({ ref: 'CreateCapacityReservationInput' })

export type CreateCapacityReservationInput = typeof CreateCapacityReservationInputSchema.infer

export const CreateDataCatalogOutputSchema = type({}).configure({ ref: 'CreateDataCatalogOutput' })

export type CreateDataCatalogOutput = typeof CreateDataCatalogOutputSchema.infer

export const DataCatalogTypeSchema = type("'LAMBDA' | 'GLUE' | 'HIVE'").configure({
  ref: 'DataCatalogType',
})

export type DataCatalogType = typeof DataCatalogTypeSchema.infer

export const ParametersMapValueSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 51200 || ctx.mustBe('at most 51200 characters'))
  .configure({ ref: 'ParametersMapValue' })

export type ParametersMapValue = typeof ParametersMapValueSchema.infer

export const ParametersMapSchema = type({ '[string]': ParametersMapValueSchema }).configure({
  ref: 'ParametersMap',
})

export type ParametersMap = typeof ParametersMapSchema.infer

export const CreateDataCatalogInputSchema = type({
  Name: type(CatalogNameStringSchema).and(
    type('unknown').describe(
      'The name of the data catalog to create. The catalog name must be unique for the Amazon Web Services account and can use a maximum of 127 alphanumeric, underscore, at sign, or hyphen characters. The remainder of the length constraint of 256 is reserved for use by Athena.',
    ),
  ),
  Type: type(DataCatalogTypeSchema).and(
    type('unknown').describe(
      'The type of data catalog to create: <code>LAMBDA</code> for a federated catalog, <code>HIVE</code> for an external hive metastore, or <code>GLUE</code> for an Glue Data Catalog.',
    ),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('A description of the data catalog to be created.'),
  ),
  'Parameters?': type(ParametersMapSchema).and(
    type('unknown').describe(
      '<p>Specifies the Lambda function or functions to use for creating the data catalog. This is a mapping whose values depend on the catalog type. </p> <ul> <li> <p>For the <code>HIVE</code> data catalog type, use the following syntax. The <code>metadata-function</code> parameter is required. <code>The sdk-version</code> parameter is optional and defaults to the currently supported version.</p> <p> <code>metadata-function=<i>lambda_arn</i>, sdk-version=<i>version_number</i> </code> </p> </li> <li> <p>For the <code>LAMBDA</code> data catalog type, use one of the following sets of required parameters, but not both.</p> <ul> <li> <p>If you have one Lambda function that processes metadata and another for reading the actual data, use the following syntax. Both parameters are required.</p> <p> <code>metadata-function=<i>lambda_arn</i>, record-function=<i>lambda_arn</i> </code> </p> </li> <li> <p> If you have a composite Lambda function that processes both metadata and data, use the following syntax to specify your Lambda function.</p> <p> <code>function=<i>lambda_arn</i> </code> </p> </li> </ul> </li> <li> <p>The <code>GLUE</code> type takes a catalog ID parameter and is required. The <code> <i>catalog_id</i> </code> is the account ID of the Amazon Web Services account to which the Glue Data Catalog belongs.</p> <p> <code>catalog-id=<i>catalog_id</i> </code> </p> <ul> <li> <p>The <code>GLUE</code> data catalog type also applies to the default <code>AwsDataCatalog</code> that already exists in your account, of which you can have only one and cannot modify.</p> </li> <li> <p>Queries that specify a Glue Data Catalog other than the default <code>AwsDataCatalog</code> must be run on Athena engine version 2.</p> </li> <li> <p>In Regions where Athena engine version 2 is not available, creating new Glue data catalogs results in an <code>INVALID_INPUT</code> error.</p> </li> </ul> </li> </ul>',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of comma separated tags to add to the data catalog that is created.',
    ),
  ),
}).configure({ ref: 'CreateDataCatalogInput' })

export type CreateDataCatalogInput = typeof CreateDataCatalogInputSchema.infer

export const CreateNamedQueryOutputSchema = type({
  'NamedQueryId?': type(NamedQueryIdSchema).and(
    type('unknown').describe('The unique ID of the query.'),
  ),
}).configure({ ref: 'CreateNamedQueryOutput' })

export type CreateNamedQueryOutput = typeof CreateNamedQueryOutputSchema.infer

export const IdempotencyTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 32 || ctx.mustBe('at least 32 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'IdempotencyToken' })

export type IdempotencyToken = typeof IdempotencyTokenSchema.infer

export const CreateNamedQueryInputSchema = type({
  Name: type(NameStringSchema).and(type('unknown').describe('The query name.')),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('The query description.'),
  ),
  Database: type(DatabaseStringSchema).and(
    type('unknown').describe('The database to which the query belongs.'),
  ),
  QueryString: type(QueryStringSchema).and(
    type('unknown').describe('The contents of the query with all query statements.'),
  ),
  'ClientRequestToken?': type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      '<p>A unique case-sensitive string used to ensure the request to create the query is idempotent (executes only once). If another <code>CreateNamedQuery</code> request is received, the same response is returned and another query is not created. If a parameter has changed, for example, the <code>QueryString</code>, an error is returned.</p> <important> <p>This token is listed as not required because Amazon Web Services SDKs (for example the Amazon Web Services SDK for Java) auto-generate the token for users. If you are not using the Amazon Web Services SDK or the Amazon Web Services CLI, you must provide this token or the action will fail.</p> </important>',
    ),
  ),
  'WorkGroup?': type(WorkGroupNameSchema).and(
    type('unknown').describe(
      'The name of the workgroup in which the named query is being created.',
    ),
  ),
}).configure({ ref: 'CreateNamedQueryInput' })

export type CreateNamedQueryInput = typeof CreateNamedQueryInputSchema.infer

export const NotebookIdSchema = type('string')
  .and(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
  .configure({ ref: 'NotebookId' })

export type NotebookId = typeof NotebookIdSchema.infer

export const CreateNotebookOutputSchema = type({
  'NotebookId?': type(NotebookIdSchema).and(
    type('unknown').describe('A unique identifier for the notebook.'),
  ),
}).configure({ ref: 'CreateNotebookOutput' })

export type CreateNotebookOutput = typeof CreateNotebookOutputSchema.infer

export const NotebookNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'NotebookName' })

export type NotebookName = typeof NotebookNameSchema.infer

export const ClientRequestTokenSchema = type('string')
  .and(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
  .configure({ ref: 'ClientRequestToken' })

export type ClientRequestToken = typeof ClientRequestTokenSchema.infer

export const CreateNotebookInputSchema = type({
  WorkGroup: type(WorkGroupNameSchema).and(
    type('unknown').describe(
      'The name of the Spark enabled workgroup in which the notebook will be created.',
    ),
  ),
  Name: type(NotebookNameSchema).and(
    type('unknown').describe(
      'The name of the <code>ipynb</code> file to be created in the Spark workgroup, without the <code>.ipynb</code> extension.',
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      '<p>A unique case-sensitive string used to ensure the request to create the notebook is idempotent (executes only once).</p> <important> <p>This token is listed as not required because Amazon Web Services SDKs (for example the Amazon Web Services SDK for Java) auto-generate the token for you. If you are not using the Amazon Web Services SDK or the Amazon Web Services CLI, you must provide this token or the action will fail.</p> </important>',
    ),
  ),
}).configure({ ref: 'CreateNotebookInput' })

export type CreateNotebookInput = typeof CreateNotebookInputSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown').configure({
  ref: 'TooManyRequestsException',
})

export type TooManyRequestsException = typeof TooManyRequestsExceptionSchema.infer

export const CreatePreparedStatementOutputSchema = type({}).configure({
  ref: 'CreatePreparedStatementOutput',
})

export type CreatePreparedStatementOutput = typeof CreatePreparedStatementOutputSchema.infer

export const CreatePreparedStatementInputSchema = type({
  StatementName: type(StatementNameSchema).and(
    type('unknown').describe('The name of the prepared statement.'),
  ),
  WorkGroup: type(WorkGroupNameSchema).and(
    type('unknown').describe('The name of the workgroup to which the prepared statement belongs.'),
  ),
  QueryStatement: type(QueryStringSchema).and(
    type('unknown').describe('The query string for the prepared statement.'),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('The description of the prepared statement.'),
  ),
}).configure({ ref: 'CreatePreparedStatementInput' })

export type CreatePreparedStatementInput = typeof CreatePreparedStatementInputSchema.infer

export const AuthTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'AuthToken' })

export type AuthToken = typeof AuthTokenSchema.infer

export const CreatePresignedNotebookUrlResponseSchema = type({
  NotebookUrl: type(StringSchema).and(
    type('unknown').describe(
      'The URL of the notebook. The URL includes the authentication token and notebook file name and points directly to the opened notebook.',
    ),
  ),
  AuthToken: type(AuthTokenSchema).and(
    type('unknown').describe('The authentication token for the notebook.'),
  ),
  AuthTokenExpirationTime: type(LongSchema).and(
    type('unknown').describe('The UTC epoch time when the authentication token expires.'),
  ),
}).configure({ ref: 'CreatePresignedNotebookUrlResponse' })

export type CreatePresignedNotebookUrlResponse =
  typeof CreatePresignedNotebookUrlResponseSchema.infer

export const SessionIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'SessionId' })

export type SessionId = typeof SessionIdSchema.infer

export const CreatePresignedNotebookUrlRequestSchema = type({
  SessionId: type(SessionIdSchema).and(type('unknown').describe('The session ID.')),
}).configure({ ref: 'CreatePresignedNotebookUrlRequest' })

export type CreatePresignedNotebookUrlRequest = typeof CreatePresignedNotebookUrlRequestSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ResourceNotFoundException',
})

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const CreateWorkGroupOutputSchema = type({}).configure({ ref: 'CreateWorkGroupOutput' })

export type CreateWorkGroupOutput = typeof CreateWorkGroupOutputSchema.infer

export const BoxedBooleanSchema = type('boolean').configure({ ref: 'BoxedBoolean' })

export type BoxedBoolean = typeof BoxedBooleanSchema.infer

export const BytesScannedCutoffValueSchema = type('number.integer >= 10000000').configure({
  ref: 'BytesScannedCutoffValue',
})

export type BytesScannedCutoffValue = typeof BytesScannedCutoffValueSchema.infer

export const RoleArnSchema = type('string')
  .and(/^arn:aws[a-z\-]*:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+$/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'RoleArn' })

export type RoleArn = typeof RoleArnSchema.infer

export const KmsKeySchema = type('string')
  .and(
    /^arn:aws[a-z\-]*:kms:([a-z0-9\-]+):\d{12}:key\/?[a-zA-Z_0-9+=,.@\-_\/]+$|^arn:aws[a-z\-]*:kms:([a-z0-9\-]+):\d{12}:alias\/?[a-zA-Z_0-9+=,.@\-_\/]+$|^alias\/[a-zA-Z0-9\/_-]+$|[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'KmsKey' })

export type KmsKey = typeof KmsKeySchema.infer

export const CustomerContentEncryptionConfigurationSchema = type({
  KmsKey: type(KmsKeySchema).and(
    type('unknown').describe(
      "The KMS key that is used to encrypt the user's data stores in Athena.",
    ),
  ),
})
  .describe(
    "Specifies the KMS key that is used to encrypt the user's data stores in Athena. This setting does not apply to Athena SQL workgroups.",
  )
  .configure({ ref: 'CustomerContentEncryptionConfiguration' })

export type CustomerContentEncryptionConfiguration =
  typeof CustomerContentEncryptionConfigurationSchema.infer

export const WorkGroupConfigurationSchema = type({
  'ResultConfiguration?': type(ResultConfigurationSchema).and(
    type('unknown').describe(
      'The configuration for the workgroup, which includes the location in Amazon S3 where query and calculation results are stored and the encryption option, if any, used for query and calculation results. To run the query, you must specify the query results location using one of the ways: either in the workgroup using this setting, or for individual queries (client-side), using <a>ResultConfiguration$OutputLocation</a>. If none of them is set, Athena issues an error that no output location is provided. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/querying.html">Working with query results, recent queries, and output files</a>.',
    ),
  ),
  'EnforceWorkGroupConfiguration?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'If set to "true", the settings for the workgroup override client-side settings. If set to "false", client-side settings are used. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/workgroups-settings-override.html">Workgroup Settings Override Client-Side Settings</a>.',
    ),
  ),
  'PublishCloudWatchMetricsEnabled?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'Indicates that the Amazon CloudWatch metrics are enabled for the workgroup.',
    ),
  ),
  'BytesScannedCutoffPerQuery?': type(BytesScannedCutoffValueSchema).and(
    type('unknown').describe(
      'The upper data usage limit (cutoff) for the amount of bytes a single query in a workgroup is allowed to scan.',
    ),
  ),
  'RequesterPaysEnabled?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'If set to <code>true</code>, allows members assigned to a workgroup to reference Amazon S3 Requester Pays buckets in queries. If set to <code>false</code>, workgroup members cannot query data from Requester Pays buckets, and queries that retrieve data from Requester Pays buckets cause an error. The default is <code>false</code>. For more information about Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/RequesterPaysBuckets.html">Requester Pays Buckets</a> in the <i>Amazon Simple Storage Service Developer Guide</i>.',
    ),
  ),
  'EngineVersion?': type(EngineVersionSchema).and(
    type('unknown').describe(
      'The engine version that all queries running on the workgroup use. Queries on the <code>AmazonAthenaPreviewFunctionality</code> workgroup run on the preview engine regardless of this setting.',
    ),
  ),
  'AdditionalConfiguration?': type(NameStringSchema).and(
    type('unknown').describe(
      'Specifies a user defined JSON string that is passed to the notebook engine.',
    ),
  ),
  'ExecutionRole?': type(RoleArnSchema).and(
    type('unknown').describe("Role used in a session for accessing the user's resources."),
  ),
  'CustomerContentEncryptionConfiguration?': type(CustomerContentEncryptionConfigurationSchema).and(
    type('unknown').describe(
      "Specifies the KMS key that is used to encrypt the user's data stores in Athena. This setting does not apply to Athena SQL workgroups.",
    ),
  ),
  'EnableMinimumEncryptionConfiguration?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      '<p>Enforces a minimal level of encryption for the workgroup for query and calculation results that are written to Amazon S3. When enabled, workgroup users can set encryption only to the minimum level set by the administrator or higher when they submit queries.</p> <p>The <code>EnforceWorkGroupConfiguration</code> setting takes precedence over the <code>EnableMinimumEncryptionConfiguration</code> flag. This means that if <code>EnforceWorkGroupConfiguration</code> is true, the <code>EnableMinimumEncryptionConfiguration</code> flag is ignored, and the workgroup configuration for encryption is used.</p>',
    ),
  ),
})
  .describe(
    'The configuration of the workgroup, which includes the location in Amazon S3 where query and calculation results are stored, the encryption option, if any, used for query and calculation results, whether the Amazon CloudWatch Metrics are enabled for the workgroup and whether workgroup settings override query settings, and the data usage limits for the amount of data scanned per query or per workgroup. The workgroup settings override is specified in <code>EnforceWorkGroupConfiguration</code> (true/false) in the <code>WorkGroupConfiguration</code>. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a>. ',
  )
  .configure({ ref: 'WorkGroupConfiguration' })

export type WorkGroupConfiguration = typeof WorkGroupConfigurationSchema.infer

export const WorkGroupDescriptionStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'WorkGroupDescriptionString' })

export type WorkGroupDescriptionString = typeof WorkGroupDescriptionStringSchema.infer

export const CreateWorkGroupInputSchema = type({
  Name: type(WorkGroupNameSchema).and(type('unknown').describe('The workgroup name.')),
  'Configuration?': type(WorkGroupConfigurationSchema).and(
    type('unknown').describe(
      "Contains configuration information for creating an Athena SQL workgroup or Spark enabled Athena workgroup. Athena SQL workgroup configuration includes the location in Amazon S3 where query and calculation results are stored, the encryption configuration, if any, used for encrypting query results, whether the Amazon CloudWatch Metrics are enabled for the workgroup, the limit for the amount of bytes scanned (cutoff) per query, if it is specified, and whether workgroup's settings (specified with <code>EnforceWorkGroupConfiguration</code>) in the <code>WorkGroupConfiguration</code> override client-side settings. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a>.",
    ),
  ),
  'Description?': type(WorkGroupDescriptionStringSchema).and(
    type('unknown').describe('The workgroup description.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of comma separated tags to add to the workgroup that is created.',
    ),
  ),
}).configure({ ref: 'CreateWorkGroupInput' })

export type CreateWorkGroupInput = typeof CreateWorkGroupInputSchema.infer

export const DeleteCapacityReservationOutputSchema = type({}).configure({
  ref: 'DeleteCapacityReservationOutput',
})

export type DeleteCapacityReservationOutput = typeof DeleteCapacityReservationOutputSchema.infer

export const DeleteCapacityReservationInputSchema = type({
  Name: type(CapacityReservationNameSchema).and(
    type('unknown').describe('The name of the capacity reservation to delete.'),
  ),
}).configure({ ref: 'DeleteCapacityReservationInput' })

export type DeleteCapacityReservationInput = typeof DeleteCapacityReservationInputSchema.infer

export const DeleteDataCatalogOutputSchema = type({}).configure({ ref: 'DeleteDataCatalogOutput' })

export type DeleteDataCatalogOutput = typeof DeleteDataCatalogOutputSchema.infer

export const DeleteDataCatalogInputSchema = type({
  Name: type(CatalogNameStringSchema).and(
    type('unknown').describe('The name of the data catalog to delete.'),
  ),
}).configure({ ref: 'DeleteDataCatalogInput' })

export type DeleteDataCatalogInput = typeof DeleteDataCatalogInputSchema.infer

export const DeleteNamedQueryOutputSchema = type({}).configure({ ref: 'DeleteNamedQueryOutput' })

export type DeleteNamedQueryOutput = typeof DeleteNamedQueryOutputSchema.infer

export const DeleteNamedQueryInputSchema = type({
  NamedQueryId: type(NamedQueryIdSchema).and(
    type('unknown').describe('The unique ID of the query to delete.'),
  ),
}).configure({ ref: 'DeleteNamedQueryInput' })

export type DeleteNamedQueryInput = typeof DeleteNamedQueryInputSchema.infer

export const DeleteNotebookOutputSchema = type({}).configure({ ref: 'DeleteNotebookOutput' })

export type DeleteNotebookOutput = typeof DeleteNotebookOutputSchema.infer

export const DeleteNotebookInputSchema = type({
  NotebookId: type(NotebookIdSchema).and(
    type('unknown').describe('The ID of the notebook to delete.'),
  ),
}).configure({ ref: 'DeleteNotebookInput' })

export type DeleteNotebookInput = typeof DeleteNotebookInputSchema.infer

export const DeletePreparedStatementOutputSchema = type({}).configure({
  ref: 'DeletePreparedStatementOutput',
})

export type DeletePreparedStatementOutput = typeof DeletePreparedStatementOutputSchema.infer

export const DeletePreparedStatementInputSchema = type({
  StatementName: type(StatementNameSchema).and(
    type('unknown').describe('The name of the prepared statement to delete.'),
  ),
  WorkGroup: type(WorkGroupNameSchema).and(
    type('unknown').describe('The workgroup to which the statement to be deleted belongs.'),
  ),
}).configure({ ref: 'DeletePreparedStatementInput' })

export type DeletePreparedStatementInput = typeof DeletePreparedStatementInputSchema.infer

export const DeleteWorkGroupOutputSchema = type({}).configure({ ref: 'DeleteWorkGroupOutput' })

export type DeleteWorkGroupOutput = typeof DeleteWorkGroupOutputSchema.infer

export const DeleteWorkGroupInputSchema = type({
  WorkGroup: type(WorkGroupNameSchema).and(
    type('unknown').describe('The unique name of the workgroup to delete.'),
  ),
  'RecursiveDeleteOption?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'The option to delete the workgroup and its contents even if the workgroup contains any named queries, query executions, or notebooks.',
    ),
  ),
}).configure({ ref: 'DeleteWorkGroupInput' })

export type DeleteWorkGroupInput = typeof DeleteWorkGroupInputSchema.infer

export const NotebookTypeSchema = type("'IPYNB'").configure({ ref: 'NotebookType' })

export type NotebookType = typeof NotebookTypeSchema.infer

export const NotebookMetadataSchema = type({
  'NotebookId?': type(NotebookIdSchema).and(type('unknown').describe('The notebook ID.')),
  'Name?': type(NotebookNameSchema).and(type('unknown').describe('The name of the notebook.')),
  'WorkGroup?': type(WorkGroupNameSchema).and(
    type('unknown').describe(
      'The name of the Spark enabled workgroup to which the notebook belongs.',
    ),
  ),
  'CreationTime?': type(DateSchema).and(
    type('unknown').describe('The time when the notebook was created.'),
  ),
  'Type?': type(NotebookTypeSchema).and(
    type('unknown').describe(
      'The type of notebook. Currently, the only valid type is <code>IPYNB</code>.',
    ),
  ),
  'LastModifiedTime?': type(DateSchema).and(
    type('unknown').describe('The time when the notebook was last modified.'),
  ),
})
  .describe(
    'Contains metadata for notebook, including the notebook name, ID, workgroup, and time created.',
  )
  .configure({ ref: 'NotebookMetadata' })

export type NotebookMetadata = typeof NotebookMetadataSchema.infer

export const PayloadSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 10485760 || ctx.mustBe('at most 10485760 characters'))
  .configure({ ref: 'Payload' })

export type Payload = typeof PayloadSchema.infer

export const ExportNotebookOutputSchema = type({
  'NotebookMetadata?': type(NotebookMetadataSchema).and(
    type('unknown').describe(
      'The notebook metadata, including notebook ID, notebook name, and workgroup name.',
    ),
  ),
  'Payload?': type(PayloadSchema).and(
    type('unknown').describe('The content of the exported notebook.'),
  ),
}).configure({ ref: 'ExportNotebookOutput' })

export type ExportNotebookOutput = typeof ExportNotebookOutputSchema.infer

export const ExportNotebookInputSchema = type({
  NotebookId: type(NotebookIdSchema).and(
    type('unknown').describe('The ID of the notebook to export.'),
  ),
}).configure({ ref: 'ExportNotebookInput' })

export type ExportNotebookInput = typeof ExportNotebookInputSchema.infer

export const CalculationExecutionIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
  .configure({ ref: 'CalculationExecutionId' })

export type CalculationExecutionId = typeof CalculationExecutionIdSchema.infer

export const S3UriSchema = type('string')
  .and(/^(https|s3|S3):\/\/([^\/]+)\/?(.*)$/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'S3Uri' })

export type S3Uri = typeof S3UriSchema.infer

export const CalculationExecutionStateSchema = type(
  "'CREATING' | 'CREATED' | 'QUEUED' | 'RUNNING' | 'CANCELING' | 'CANCELED' | 'COMPLETED' | 'FAILED'",
).configure({ ref: 'CalculationExecutionState' })

export type CalculationExecutionState = typeof CalculationExecutionStateSchema.infer

export const CalculationStatusSchema = type({
  'SubmissionDateTime?': type(DateSchema).and(
    type('unknown').describe('The date and time the calculation was submitted for processing.'),
  ),
  'CompletionDateTime?': type(DateSchema).and(
    type('unknown').describe('The date and time the calculation completed processing.'),
  ),
  'State?': type(CalculationExecutionStateSchema).and(
    type('unknown').describe(
      '<p>The state of the calculation execution. A description of each state follows.</p> <p> <code>CREATING</code> - The calculation is in the process of being created.</p> <p> <code>CREATED</code> - The calculation has been created and is ready to run.</p> <p> <code>QUEUED</code> - The calculation has been queued for processing.</p> <p> <code>RUNNING</code> - The calculation is running.</p> <p> <code>CANCELING</code> - A request to cancel the calculation has been received and the system is working to stop it.</p> <p> <code>CANCELED</code> - The calculation is no longer running as the result of a cancel request.</p> <p> <code>COMPLETED</code> - The calculation has completed without error.</p> <p> <code>FAILED</code> - The calculation failed and is no longer running.</p>',
    ),
  ),
  'StateChangeReason?': type(DescriptionStringSchema).and(
    type('unknown').describe(
      'The reason for the calculation state change (for example, the calculation was canceled because the session was terminated).',
    ),
  ),
})
  .describe('Contains information about the status of a notebook calculation.')
  .configure({ ref: 'CalculationStatus' })

export type CalculationStatus = typeof CalculationStatusSchema.infer

export const CalculationStatisticsSchema = type({
  'DpuExecutionInMillis?': type(LongSchema).and(
    type('unknown').describe(
      'The data processing unit execution time in milliseconds for the calculation.',
    ),
  ),
  'Progress?': type(DescriptionStringSchema).and(
    type('unknown').describe('The progress of the calculation.'),
  ),
})
  .describe('Contains statistics for a notebook calculation.')
  .configure({ ref: 'CalculationStatistics' })

export type CalculationStatistics = typeof CalculationStatisticsSchema.infer

export const CalculationResultTypeSchema = type('string')
  .and(/\w+\/[-+.\w]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'CalculationResultType' })

export type CalculationResultType = typeof CalculationResultTypeSchema.infer

export const CalculationResultSchema = type({
  'StdOutS3Uri?': type(S3UriSchema).and(
    type('unknown').describe(
      'The Amazon S3 location of the <code>stdout</code> file for the calculation.',
    ),
  ),
  'StdErrorS3Uri?': type(S3UriSchema).and(
    type('unknown').describe(
      'The Amazon S3 location of the <code>stderr</code> error messages file for the calculation.',
    ),
  ),
  'ResultS3Uri?': type(S3UriSchema).and(
    type('unknown').describe('The Amazon S3 location of the folder for the calculation results.'),
  ),
  'ResultType?': type(CalculationResultTypeSchema).and(
    type('unknown').describe('The data format of the calculation result.'),
  ),
})
  .describe('Contains information about an application-specific calculation result.')
  .configure({ ref: 'CalculationResult' })

export type CalculationResult = typeof CalculationResultSchema.infer

export const GetCalculationExecutionResponseSchema = type({
  'CalculationExecutionId?': type(CalculationExecutionIdSchema).and(
    type('unknown').describe('The calculation execution UUID.'),
  ),
  'SessionId?': type(SessionIdSchema).and(
    type('unknown').describe('The session ID that the calculation ran in.'),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('The description of the calculation execution.'),
  ),
  'WorkingDirectory?': type(S3UriSchema).and(
    type('unknown').describe('The Amazon S3 location in which calculation results are stored.'),
  ),
  'Status?': type(CalculationStatusSchema).and(
    type('unknown').describe('Contains information about the status of the calculation.'),
  ),
  'Statistics?': type(CalculationStatisticsSchema).and(
    type('unknown').describe(
      'Contains information about the data processing unit (DPU) execution time and progress. This field is populated only when statistics are available.',
    ),
  ),
  'Result?': type(CalculationResultSchema).and(
    type('unknown').describe(
      'Contains result information. This field is populated only if the calculation is completed.',
    ),
  ),
}).configure({ ref: 'GetCalculationExecutionResponse' })

export type GetCalculationExecutionResponse = typeof GetCalculationExecutionResponseSchema.infer

export const GetCalculationExecutionRequestSchema = type({
  CalculationExecutionId: type(CalculationExecutionIdSchema).and(
    type('unknown').describe('The calculation execution UUID.'),
  ),
}).configure({ ref: 'GetCalculationExecutionRequest' })

export type GetCalculationExecutionRequest = typeof GetCalculationExecutionRequestSchema.infer

export const CodeBlockSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 68000 || ctx.mustBe('at most 68000 characters'))
  .configure({ ref: 'CodeBlock' })

export type CodeBlock = typeof CodeBlockSchema.infer

export const GetCalculationExecutionCodeResponseSchema = type({
  'CodeBlock?': type(CodeBlockSchema).and(
    type('unknown').describe('The unencrypted code that was executed for the calculation.'),
  ),
}).configure({ ref: 'GetCalculationExecutionCodeResponse' })

export type GetCalculationExecutionCodeResponse =
  typeof GetCalculationExecutionCodeResponseSchema.infer

export const GetCalculationExecutionCodeRequestSchema = type({
  CalculationExecutionId: type(CalculationExecutionIdSchema).and(
    type('unknown').describe('The calculation execution UUID.'),
  ),
}).configure({ ref: 'GetCalculationExecutionCodeRequest' })

export type GetCalculationExecutionCodeRequest =
  typeof GetCalculationExecutionCodeRequestSchema.infer

export const GetCalculationExecutionStatusResponseSchema = type({
  'Status?': type(CalculationStatusSchema).and(
    type('unknown').describe('Contains information about the calculation execution status.'),
  ),
  'Statistics?': type(CalculationStatisticsSchema).and(
    type('unknown').describe('Contains information about the DPU execution time and progress.'),
  ),
}).configure({ ref: 'GetCalculationExecutionStatusResponse' })

export type GetCalculationExecutionStatusResponse =
  typeof GetCalculationExecutionStatusResponseSchema.infer

export const GetCalculationExecutionStatusRequestSchema = type({
  CalculationExecutionId: type(CalculationExecutionIdSchema).and(
    type('unknown').describe('The calculation execution UUID.'),
  ),
}).configure({ ref: 'GetCalculationExecutionStatusRequest' })

export type GetCalculationExecutionStatusRequest =
  typeof GetCalculationExecutionStatusRequestSchema.infer

export const WorkGroupNamesListSchema = type(WorkGroupNameSchema)
  .array()
  .configure({ ref: 'WorkGroupNamesList' })

export type WorkGroupNamesList = typeof WorkGroupNamesListSchema.infer

export const CapacityAssignmentSchema = type({
  'WorkGroupNames?': type(WorkGroupNamesListSchema).and(
    type('unknown').describe('The list of workgroup names for the capacity assignment.'),
  ),
})
  .describe('A mapping between one or more workgroups and a capacity reservation.')
  .configure({ ref: 'CapacityAssignment' })

export type CapacityAssignment = typeof CapacityAssignmentSchema.infer

export const CapacityAssignmentsListSchema = type(CapacityAssignmentSchema)
  .array()
  .configure({ ref: 'CapacityAssignmentsList' })

export type CapacityAssignmentsList = typeof CapacityAssignmentsListSchema.infer

export const CapacityAssignmentConfigurationSchema = type({
  'CapacityReservationName?': type(CapacityReservationNameSchema).and(
    type('unknown').describe(
      'The name of the reservation that the capacity assignment configuration is for.',
    ),
  ),
  'CapacityAssignments?': type(CapacityAssignmentsListSchema).and(
    type('unknown').describe(
      'The list of assignments that make up the capacity assignment configuration.',
    ),
  ),
})
  .describe(
    'Assigns Athena workgroups (and hence their queries) to capacity reservations. A capacity reservation can have only one capacity assignment configuration, but the capacity assignment configuration can be made up of multiple individual assignments. Each assignment specifies how Athena queries can consume capacity from the capacity reservation that their workgroup is mapped to.',
  )
  .configure({ ref: 'CapacityAssignmentConfiguration' })

export type CapacityAssignmentConfiguration = typeof CapacityAssignmentConfigurationSchema.infer

export const GetCapacityAssignmentConfigurationOutputSchema = type({
  CapacityAssignmentConfiguration: type(CapacityAssignmentConfigurationSchema).and(
    type('unknown').describe(
      'The requested capacity assignment configuration for the specified capacity reservation.',
    ),
  ),
}).configure({ ref: 'GetCapacityAssignmentConfigurationOutput' })

export type GetCapacityAssignmentConfigurationOutput =
  typeof GetCapacityAssignmentConfigurationOutputSchema.infer

export const GetCapacityAssignmentConfigurationInputSchema = type({
  CapacityReservationName: type(CapacityReservationNameSchema).and(
    type('unknown').describe(
      'The name of the capacity reservation to retrieve the capacity assignment configuration for.',
    ),
  ),
}).configure({ ref: 'GetCapacityAssignmentConfigurationInput' })

export type GetCapacityAssignmentConfigurationInput =
  typeof GetCapacityAssignmentConfigurationInputSchema.infer

export const CapacityReservationStatusSchema = type(
  "'PENDING' | 'ACTIVE' | 'CANCELLING' | 'CANCELLED' | 'FAILED' | 'UPDATE_PENDING'",
).configure({ ref: 'CapacityReservationStatus' })

export type CapacityReservationStatus = typeof CapacityReservationStatusSchema.infer

export const AllocatedDpusIntegerSchema = type('number.integer >= 0').configure({
  ref: 'AllocatedDpusInteger',
})

export type AllocatedDpusInteger = typeof AllocatedDpusIntegerSchema.infer

export const CapacityAllocationStatusSchema = type("'PENDING' | 'SUCCEEDED' | 'FAILED'").configure({
  ref: 'CapacityAllocationStatus',
})

export type CapacityAllocationStatus = typeof CapacityAllocationStatusSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'Timestamp' })

export type Timestamp = typeof TimestampSchema.infer

export const CapacityAllocationSchema = type({
  Status: type(CapacityAllocationStatusSchema).and(
    type('unknown').describe('The status of the capacity allocation.'),
  ),
  'StatusMessage?': type(StringSchema).and(
    type('unknown').describe('The status message of the capacity allocation.'),
  ),
  RequestTime: type(TimestampSchema).and(
    type('unknown').describe('The time when the capacity allocation was requested.'),
  ),
  'RequestCompletionTime?': type(TimestampSchema).and(
    type('unknown').describe('The time when the capacity allocation request was completed.'),
  ),
})
  .describe(
    'Contains the submission time of a single allocation request for a capacity reservation and the most recent status of the attempted allocation.',
  )
  .configure({ ref: 'CapacityAllocation' })

export type CapacityAllocation = typeof CapacityAllocationSchema.infer

export const CapacityReservationSchema = type({
  Name: type(CapacityReservationNameSchema).and(
    type('unknown').describe('The name of the capacity reservation.'),
  ),
  Status: type(CapacityReservationStatusSchema).and(
    type('unknown').describe('The status of the capacity reservation.'),
  ),
  TargetDpus: type(TargetDpusIntegerSchema).and(
    type('unknown').describe('The number of data processing units requested.'),
  ),
  AllocatedDpus: type(AllocatedDpusIntegerSchema).and(
    type('unknown').describe('The number of data processing units currently allocated.'),
  ),
  'LastAllocation?': CapacityAllocationSchema,
  'LastSuccessfulAllocationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time of the most recent capacity allocation that succeeded.'),
  ),
  CreationTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The time in UTC epoch millis when the capacity reservation was created.',
    ),
  ),
})
  .describe(
    'A reservation for a specified number of data processing units (DPUs). When a reservation is initially created, it has no DPUs. Athena allocates DPUs until the allocated amount equals the requested amount.',
  )
  .configure({ ref: 'CapacityReservation' })

export type CapacityReservation = typeof CapacityReservationSchema.infer

export const GetCapacityReservationOutputSchema = type({
  CapacityReservation: type(CapacityReservationSchema).and(
    type('unknown').describe('The requested capacity reservation structure.'),
  ),
}).configure({ ref: 'GetCapacityReservationOutput' })

export type GetCapacityReservationOutput = typeof GetCapacityReservationOutputSchema.infer

export const GetCapacityReservationInputSchema = type({
  Name: type(CapacityReservationNameSchema).and(
    type('unknown').describe('The name of the capacity reservation.'),
  ),
}).configure({ ref: 'GetCapacityReservationInput' })

export type GetCapacityReservationInput = typeof GetCapacityReservationInputSchema.infer

export const DataCatalogSchema = type({
  Name: type(CatalogNameStringSchema).and(
    type('unknown').describe(
      'The name of the data catalog. The catalog name must be unique for the Amazon Web Services account and can use a maximum of 127 alphanumeric, underscore, at sign, or hyphen characters. The remainder of the length constraint of 256 is reserved for use by Athena.',
    ),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('An optional description of the data catalog.'),
  ),
  Type: type(DataCatalogTypeSchema).and(
    type('unknown').describe(
      'The type of data catalog to create: <code>LAMBDA</code> for a federated catalog, <code>HIVE</code> for an external hive metastore, or <code>GLUE</code> for an Glue Data Catalog.',
    ),
  ),
  'Parameters?': type(ParametersMapSchema).and(
    type('unknown').describe(
      '<p>Specifies the Lambda function or functions to use for the data catalog. This is a mapping whose values depend on the catalog type. </p> <ul> <li> <p>For the <code>HIVE</code> data catalog type, use the following syntax. The <code>metadata-function</code> parameter is required. <code>The sdk-version</code> parameter is optional and defaults to the currently supported version.</p> <p> <code>metadata-function=<i>lambda_arn</i>, sdk-version=<i>version_number</i> </code> </p> </li> <li> <p>For the <code>LAMBDA</code> data catalog type, use one of the following sets of required parameters, but not both.</p> <ul> <li> <p>If you have one Lambda function that processes metadata and another for reading the actual data, use the following syntax. Both parameters are required.</p> <p> <code>metadata-function=<i>lambda_arn</i>, record-function=<i>lambda_arn</i> </code> </p> </li> <li> <p> If you have a composite Lambda function that processes both metadata and data, use the following syntax to specify your Lambda function.</p> <p> <code>function=<i>lambda_arn</i> </code> </p> </li> </ul> </li> <li> <p>The <code>GLUE</code> type takes a catalog ID parameter and is required. The <code> <i>catalog_id</i> </code> is the account ID of the Amazon Web Services account to which the Glue catalog belongs.</p> <p> <code>catalog-id=<i>catalog_id</i> </code> </p> <ul> <li> <p>The <code>GLUE</code> data catalog type also applies to the default <code>AwsDataCatalog</code> that already exists in your account, of which you can have only one and cannot modify.</p> </li> <li> <p>Queries that specify a Glue Data Catalog other than the default <code>AwsDataCatalog</code> must be run on Athena engine version 2.</p> </li> </ul> </li> </ul>',
    ),
  ),
})
  .describe(
    '<p>Contains information about a data catalog in an Amazon Web Services account.</p> <note> <p>In the Athena console, data catalogs are listed as "data sources" on the <b>Data sources</b> page under the <b>Data source name</b> column.</p> </note>',
  )
  .configure({ ref: 'DataCatalog' })

export type DataCatalog = typeof DataCatalogSchema.infer

export const GetDataCatalogOutputSchema = type({
  'DataCatalog?': type(DataCatalogSchema).and(
    type('unknown').describe('The data catalog returned.'),
  ),
}).configure({ ref: 'GetDataCatalogOutput' })

export type GetDataCatalogOutput = typeof GetDataCatalogOutputSchema.infer

export const GetDataCatalogInputSchema = type({
  Name: type(CatalogNameStringSchema).and(
    type('unknown').describe('The name of the data catalog to return.'),
  ),
}).configure({ ref: 'GetDataCatalogInput' })

export type GetDataCatalogInput = typeof GetDataCatalogInputSchema.infer

export const DatabaseSchema = type({
  Name: type(NameStringSchema).and(type('unknown').describe('The name of the database.')),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('An optional description of the database.'),
  ),
  'Parameters?': type(ParametersMapSchema).and(
    type('unknown').describe('A set of custom key/value pairs.'),
  ),
})
  .describe('Contains metadata information for a database in a data catalog.')
  .configure({ ref: 'Database' })

export type Database = typeof DatabaseSchema.infer

export const GetDatabaseOutputSchema = type({
  'Database?': type(DatabaseSchema).and(type('unknown').describe('The database returned.')),
}).configure({ ref: 'GetDatabaseOutput' })

export type GetDatabaseOutput = typeof GetDatabaseOutputSchema.infer

export const GetDatabaseInputSchema = type({
  CatalogName: type(CatalogNameStringSchema).and(
    type('unknown').describe('The name of the data catalog that contains the database to return.'),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe('The name of the database to return.'),
  ),
}).configure({ ref: 'GetDatabaseInput' })

export type GetDatabaseInput = typeof GetDatabaseInputSchema.infer

export const MetadataExceptionSchema = type('unknown').configure({ ref: 'MetadataException' })

export type MetadataException = typeof MetadataExceptionSchema.infer

export const GetNamedQueryOutputSchema = type({
  'NamedQuery?': type(NamedQuerySchema).and(
    type('unknown').describe('Information about the query.'),
  ),
}).configure({ ref: 'GetNamedQueryOutput' })

export type GetNamedQueryOutput = typeof GetNamedQueryOutputSchema.infer

export const GetNamedQueryInputSchema = type({
  NamedQueryId: type(NamedQueryIdSchema).and(
    type('unknown').describe(
      'The unique ID of the query. Use <a>ListNamedQueries</a> to get query IDs.',
    ),
  ),
}).configure({ ref: 'GetNamedQueryInput' })

export type GetNamedQueryInput = typeof GetNamedQueryInputSchema.infer

export const GetNotebookMetadataOutputSchema = type({
  'NotebookMetadata?': type(NotebookMetadataSchema).and(
    type('unknown').describe('The metadata that is returned for the specified notebook ID.'),
  ),
}).configure({ ref: 'GetNotebookMetadataOutput' })

export type GetNotebookMetadataOutput = typeof GetNotebookMetadataOutputSchema.infer

export const GetNotebookMetadataInputSchema = type({
  NotebookId: type(NotebookIdSchema).and(
    type('unknown').describe('The ID of the notebook whose metadata is to be retrieved.'),
  ),
}).configure({ ref: 'GetNotebookMetadataInput' })

export type GetNotebookMetadataInput = typeof GetNotebookMetadataInputSchema.infer

export const GetPreparedStatementOutputSchema = type({
  'PreparedStatement?': type(PreparedStatementSchema).and(
    type('unknown').describe('The name of the prepared statement that was retrieved.'),
  ),
}).configure({ ref: 'GetPreparedStatementOutput' })

export type GetPreparedStatementOutput = typeof GetPreparedStatementOutputSchema.infer

export const GetPreparedStatementInputSchema = type({
  StatementName: type(StatementNameSchema).and(
    type('unknown').describe('The name of the prepared statement to retrieve.'),
  ),
  WorkGroup: type(WorkGroupNameSchema).and(
    type('unknown').describe('The workgroup to which the statement to be retrieved belongs.'),
  ),
}).configure({ ref: 'GetPreparedStatementInput' })

export type GetPreparedStatementInput = typeof GetPreparedStatementInputSchema.infer

export const GetQueryExecutionOutputSchema = type({
  'QueryExecution?': type(QueryExecutionSchema).and(
    type('unknown').describe('Information about the query execution.'),
  ),
}).configure({ ref: 'GetQueryExecutionOutput' })

export type GetQueryExecutionOutput = typeof GetQueryExecutionOutputSchema.infer

export const GetQueryExecutionInputSchema = type({
  QueryExecutionId: type(QueryExecutionIdSchema).and(
    type('unknown').describe('The unique ID of the query execution.'),
  ),
}).configure({ ref: 'GetQueryExecutionInput' })

export type GetQueryExecutionInput = typeof GetQueryExecutionInputSchema.infer

export const DatumStringSchema = type('string').configure({ ref: 'datumString' })

export type DatumString = typeof DatumStringSchema.infer

export const DatumSchema = type({
  'VarCharValue?': type(DatumStringSchema).and(type('unknown').describe('The value of the datum.')),
})
  .describe('A piece of data (a field in the table).')
  .configure({ ref: 'Datum' })

export type Datum = typeof DatumSchema.infer

export const DatumListSchema = type(DatumSchema).array().configure({ ref: 'datumList' })

export type DatumList = typeof DatumListSchema.infer

export const RowSchema = type({
  'Data?': type(DatumListSchema).and(
    type('unknown').describe('The data that populates a row in a query result table.'),
  ),
})
  .describe('The rows that make up a query result table.')
  .configure({ ref: 'Row' })

export type Row = typeof RowSchema.infer

export const RowListSchema = type(RowSchema).array().configure({ ref: 'RowList' })

export type RowList = typeof RowListSchema.infer

export const IntegerSchema = type('number.integer').configure({ ref: 'Integer' })

export type Integer = typeof IntegerSchema.infer

export const ColumnNullableSchema = type("'NOT_NULL' | 'NULLABLE' | 'UNKNOWN'").configure({
  ref: 'ColumnNullable',
})

export type ColumnNullable = typeof ColumnNullableSchema.infer

export const ColumnInfoSchema = type({
  'CatalogName?': type(StringSchema).and(
    type('unknown').describe('The catalog to which the query results belong.'),
  ),
  'SchemaName?': type(StringSchema).and(
    type('unknown').describe('The schema name (database name) to which the query results belong.'),
  ),
  'TableName?': type(StringSchema).and(
    type('unknown').describe('The table name for the query results.'),
  ),
  Name: type(StringSchema).and(type('unknown').describe('The name of the column.')),
  'Label?': type(StringSchema).and(type('unknown').describe('A column label.')),
  Type: type(StringSchema).and(type('unknown').describe('The data type of the column.')),
  'Precision?': type(IntegerSchema).and(
    type('unknown').describe(
      'For <code>DECIMAL</code> data types, specifies the total number of digits, up to 38. For performance reasons, we recommend up to 18 digits.',
    ),
  ),
  'Scale?': type(IntegerSchema).and(
    type('unknown').describe(
      'For <code>DECIMAL</code> data types, specifies the total number of digits in the fractional part of the value. Defaults to 0.',
    ),
  ),
  'Nullable?': type(ColumnNullableSchema).and(
    type('unknown').describe("Indicates the column's nullable status."),
  ),
  'CaseSensitive?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether values in the column are case-sensitive.'),
  ),
})
  .describe('Information about the columns in a query execution result.')
  .configure({ ref: 'ColumnInfo' })

export type ColumnInfo = typeof ColumnInfoSchema.infer

export const ColumnInfoListSchema = type(ColumnInfoSchema)
  .array()
  .configure({ ref: 'ColumnInfoList' })

export type ColumnInfoList = typeof ColumnInfoListSchema.infer

export const ResultSetMetadataSchema = type({
  'ColumnInfo?': type(ColumnInfoListSchema).and(
    type('unknown').describe('Information about the columns returned in a query result metadata.'),
  ),
})
  .describe(
    'The metadata that describes the column structure and data types of a table of query results. To return a <code>ResultSetMetadata</code> object, use <a>GetQueryResults</a>.',
  )
  .configure({ ref: 'ResultSetMetadata' })

export type ResultSetMetadata = typeof ResultSetMetadataSchema.infer

export const ResultSetSchema = type({
  'Rows?': type(RowListSchema).and(type('unknown').describe('The rows in the table.')),
  'ResultSetMetadata?': type(ResultSetMetadataSchema).and(
    type('unknown').describe(
      'The metadata that describes the column structure and data types of a table of query results.',
    ),
  ),
})
  .describe(
    'The metadata and rows that make up a query result set. The metadata describes the column structure and data types. To return a <code>ResultSet</code> object, use <a>GetQueryResults</a>.',
  )
  .configure({ ref: 'ResultSet' })

export type ResultSet = typeof ResultSetSchema.infer

export const TokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'Token' })

export type Token = typeof TokenSchema.infer

export const GetQueryResultsOutputSchema = type({
  'UpdateCount?': type(LongSchema).and(
    type('unknown').describe(
      'The number of rows inserted with a <code>CREATE TABLE AS SELECT</code> statement. ',
    ),
  ),
  'ResultSet?': type(ResultSetSchema).and(
    type('unknown').describe('The results of the query execution.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
    ),
  ),
}).configure({ ref: 'GetQueryResultsOutput' })

export type GetQueryResultsOutput = typeof GetQueryResultsOutputSchema.infer

export const MaxQueryResultsSchema = type('number.integer >= 1 & number.integer <= 1000').configure(
  { ref: 'MaxQueryResults' },
)

export type MaxQueryResults = typeof MaxQueryResultsSchema.infer

export const GetQueryResultsInputSchema = type({
  QueryExecutionId: type(QueryExecutionIdSchema).and(
    type('unknown').describe('The unique ID of the query execution.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
    ),
  ),
  'MaxResults?': type(MaxQueryResultsSchema).and(
    type('unknown').describe('The maximum number of results (rows) to return in this request.'),
  ),
}).configure({ ref: 'GetQueryResultsInput' })

export type GetQueryResultsInput = typeof GetQueryResultsInputSchema.infer

export const QueryRuntimeStatisticsTimelineSchema = type({
  'QueryQueueTimeInMillis?': type(LongSchema).and(
    type('unknown').describe(
      'The number of milliseconds that the query was in your query queue waiting for resources. Note that if transient errors occur, Athena might automatically add the query back to the queue.',
    ),
  ),
  'QueryPlanningTimeInMillis?': type(LongSchema).and(
    type('unknown').describe(
      'The number of milliseconds that Athena took to plan the query processing flow. This includes the time spent retrieving table partitions from the data source. Note that because the query engine performs the query planning, query planning time is a subset of engine processing time.',
    ),
  ),
  'EngineExecutionTimeInMillis?': type(LongSchema).and(
    type('unknown').describe('The number of milliseconds that the query took to execute.'),
  ),
  'ServiceProcessingTimeInMillis?': type(LongSchema).and(
    type('unknown').describe(
      'The number of milliseconds that Athena took to finalize and publish the query results after the query engine finished running the query.',
    ),
  ),
  'TotalExecutionTimeInMillis?': type(LongSchema).and(
    type('unknown').describe('The number of milliseconds that Athena took to run the query.'),
  ),
})
  .describe(
    'Timeline statistics such as query queue time, planning time, execution time, service processing time, and total execution time.',
  )
  .configure({ ref: 'QueryRuntimeStatisticsTimeline' })

export type QueryRuntimeStatisticsTimeline = typeof QueryRuntimeStatisticsTimelineSchema.infer

export const QueryRuntimeStatisticsRowsSchema = type({
  'InputRows?': type(LongSchema).and(
    type('unknown').describe('The number of rows read to execute the query.'),
  ),
  'InputBytes?': type(LongSchema).and(
    type('unknown').describe('The number of bytes read to execute the query.'),
  ),
  'OutputBytes?': type(LongSchema).and(
    type('unknown').describe('The number of bytes returned by the query.'),
  ),
  'OutputRows?': type(LongSchema).and(
    type('unknown').describe('The number of rows returned by the query.'),
  ),
})
  .describe(
    'Statistics such as input rows and bytes read by the query, rows and bytes output by the query, and the number of rows written by the query.',
  )
  .configure({ ref: 'QueryRuntimeStatisticsRows' })

export type QueryRuntimeStatisticsRows = typeof QueryRuntimeStatisticsRowsSchema.infer

export const StringListSchema = type(StringSchema).array().configure({ ref: 'StringList' })

export type StringList = typeof StringListSchema.infer

export const QueryStagePlanNodeSchema = scope({
  StringSchema: StringSchema,
  StringListSchema: StringListSchema,
  QueryStagePlanNodesSchema: 'QueryStagePlanNodeSchema[]',
  QueryStagePlanNodeSchema: [
    {
      'Name?': [
        'StringSchema',
        '&',
        [
          'unknown',
          '@',
          'Name of the query stage plan that describes the operation this stage is performing as part of query execution.',
        ],
      ],
      'Identifier?': [
        'StringSchema',
        '&',
        [
          'unknown',
          '@',
          'Information about the operation this query stage plan node is performing.',
        ],
      ],
      'Children?': [
        'QueryStagePlanNodesSchema',
        '&',
        [
          'unknown',
          '@',
          'Stage plan information such as name, identifier, sub plans, and remote sources of child plan nodes/',
        ],
      ],
      'RemoteSources?': ['StringListSchema', '&', ['unknown', '@', 'Source plan node IDs.']],
    },
    '@',
    'Stage plan information such as name, identifier, sub plans, and remote sources.',
  ],
})
  .export()
  .QueryStagePlanNodeSchema.configure({ ref: 'QueryStagePlanNode' })

export type QueryStagePlanNode = typeof QueryStagePlanNodeSchema.infer

export const QueryStagePlanNodesSchema = scope({
  StringSchema: StringSchema,
  StringListSchema: StringListSchema,
  QueryStagePlanNodesSchema: 'QueryStagePlanNodeSchema[]',
  QueryStagePlanNodeSchema: [
    {
      'Name?': [
        'StringSchema',
        '&',
        [
          'unknown',
          '@',
          'Name of the query stage plan that describes the operation this stage is performing as part of query execution.',
        ],
      ],
      'Identifier?': [
        'StringSchema',
        '&',
        [
          'unknown',
          '@',
          'Information about the operation this query stage plan node is performing.',
        ],
      ],
      'Children?': [
        'QueryStagePlanNodesSchema',
        '&',
        [
          'unknown',
          '@',
          'Stage plan information such as name, identifier, sub plans, and remote sources of child plan nodes/',
        ],
      ],
      'RemoteSources?': ['StringListSchema', '&', ['unknown', '@', 'Source plan node IDs.']],
    },
    '@',
    'Stage plan information such as name, identifier, sub plans, and remote sources.',
  ],
})
  .export()
  .QueryStagePlanNodesSchema.configure({ ref: 'QueryStagePlanNodes' })

export type QueryStagePlanNodes = typeof QueryStagePlanNodesSchema.infer

export const QueryStageSchema = scope({
  LongSchema: LongSchema,
  StringSchema: StringSchema,
  QueryStagePlanNodeSchema: QueryStagePlanNodeSchema,
  QueryStagesSchema: 'QueryStageSchema[]',
  QueryStageSchema: [
    {
      'StageId?': ['LongSchema', '&', ['unknown', '@', 'The identifier for a stage.']],
      'State?': [
        'StringSchema',
        '&',
        ['unknown', '@', 'State of the stage after query execution.'],
      ],
      'OutputBytes?': [
        'LongSchema',
        '&',
        ['unknown', '@', 'The number of bytes output from the stage after execution.'],
      ],
      'OutputRows?': [
        'LongSchema',
        '&',
        ['unknown', '@', 'The number of rows output from the stage after execution.'],
      ],
      'InputBytes?': [
        'LongSchema',
        '&',
        ['unknown', '@', 'The number of bytes input into the stage for execution.'],
      ],
      'InputRows?': [
        'LongSchema',
        '&',
        ['unknown', '@', 'The number of rows input into the stage for execution.'],
      ],
      'ExecutionTime?': ['LongSchema', '&', ['unknown', '@', 'Time taken to execute this stage.']],
      'QueryStagePlan?': [
        'QueryStagePlanNodeSchema',
        '&',
        [
          'unknown',
          '@',
          'Stage plan information such as name, identifier, sub plans, and source stages.',
        ],
      ],
      'SubStages?': [
        'QueryStagesSchema',
        '&',
        ['unknown', '@', 'List of sub query stages that form this stage execution plan.'],
      ],
    },
    '@',
    'Stage statistics such as input and output rows and bytes, execution time and stage state. This information also includes substages and the query stage plan.',
  ],
})
  .export()
  .QueryStageSchema.configure({ ref: 'QueryStage' })

export type QueryStage = typeof QueryStageSchema.infer

export const QueryStagesSchema = scope({
  LongSchema: LongSchema,
  StringSchema: StringSchema,
  QueryStagePlanNodeSchema: QueryStagePlanNodeSchema,
  QueryStagesSchema: 'QueryStageSchema[]',
  QueryStageSchema: [
    {
      'StageId?': ['LongSchema', '&', ['unknown', '@', 'The identifier for a stage.']],
      'State?': [
        'StringSchema',
        '&',
        ['unknown', '@', 'State of the stage after query execution.'],
      ],
      'OutputBytes?': [
        'LongSchema',
        '&',
        ['unknown', '@', 'The number of bytes output from the stage after execution.'],
      ],
      'OutputRows?': [
        'LongSchema',
        '&',
        ['unknown', '@', 'The number of rows output from the stage after execution.'],
      ],
      'InputBytes?': [
        'LongSchema',
        '&',
        ['unknown', '@', 'The number of bytes input into the stage for execution.'],
      ],
      'InputRows?': [
        'LongSchema',
        '&',
        ['unknown', '@', 'The number of rows input into the stage for execution.'],
      ],
      'ExecutionTime?': ['LongSchema', '&', ['unknown', '@', 'Time taken to execute this stage.']],
      'QueryStagePlan?': [
        'QueryStagePlanNodeSchema',
        '&',
        [
          'unknown',
          '@',
          'Stage plan information such as name, identifier, sub plans, and source stages.',
        ],
      ],
      'SubStages?': [
        'QueryStagesSchema',
        '&',
        ['unknown', '@', 'List of sub query stages that form this stage execution plan.'],
      ],
    },
    '@',
    'Stage statistics such as input and output rows and bytes, execution time and stage state. This information also includes substages and the query stage plan.',
  ],
})
  .export()
  .QueryStagesSchema.configure({ ref: 'QueryStages' })

export type QueryStages = typeof QueryStagesSchema.infer

export const QueryRuntimeStatisticsSchema = type({
  'Timeline?': QueryRuntimeStatisticsTimelineSchema,
  'Rows?': QueryRuntimeStatisticsRowsSchema,
  'OutputStage?': type(QueryStageSchema).and(
    type('unknown').describe(
      'Stage statistics such as input and output rows and bytes, execution time, and stage state. This information also includes substages and the query stage plan.',
    ),
  ),
})
  .describe(
    'The query execution timeline, statistics on input and output rows and bytes, and the different query stages that form the query execution plan.',
  )
  .configure({ ref: 'QueryRuntimeStatistics' })

export type QueryRuntimeStatistics = typeof QueryRuntimeStatisticsSchema.infer

export const GetQueryRuntimeStatisticsOutputSchema = type({
  'QueryRuntimeStatistics?': type(QueryRuntimeStatisticsSchema).and(
    type('unknown').describe('Runtime statistics about the query execution.'),
  ),
}).configure({ ref: 'GetQueryRuntimeStatisticsOutput' })

export type GetQueryRuntimeStatisticsOutput = typeof GetQueryRuntimeStatisticsOutputSchema.infer

export const GetQueryRuntimeStatisticsInputSchema = type({
  QueryExecutionId: type(QueryExecutionIdSchema).and(
    type('unknown').describe('The unique ID of the query execution.'),
  ),
}).configure({ ref: 'GetQueryRuntimeStatisticsInput' })

export type GetQueryRuntimeStatisticsInput = typeof GetQueryRuntimeStatisticsInputSchema.infer

export const CoordinatorDpuSizeSchema = type('number.integer >= 1 & number.integer <= 1').configure(
  { ref: 'CoordinatorDpuSize' },
)

export type CoordinatorDpuSize = typeof CoordinatorDpuSizeSchema.infer

export const MaxConcurrentDpusSchema = type(
  'number.integer >= 2 & number.integer <= 5000',
).configure({ ref: 'MaxConcurrentDpus' })

export type MaxConcurrentDpus = typeof MaxConcurrentDpusSchema.infer

export const DefaultExecutorDpuSizeSchema = type(
  'number.integer >= 1 & number.integer <= 1',
).configure({ ref: 'DefaultExecutorDpuSize' })

export type DefaultExecutorDpuSize = typeof DefaultExecutorDpuSizeSchema.infer

export const EngineConfigurationSchema = type({
  'CoordinatorDpuSize?': type(CoordinatorDpuSizeSchema).and(
    type('unknown').describe(
      'The number of DPUs to use for the coordinator. A coordinator is a special executor that orchestrates processing work and manages other executors in a notebook session. The default is 1.',
    ),
  ),
  MaxConcurrentDpus: type(MaxConcurrentDpusSchema).and(
    type('unknown').describe('The maximum number of DPUs that can run concurrently.'),
  ),
  'DefaultExecutorDpuSize?': type(DefaultExecutorDpuSizeSchema).and(
    type('unknown').describe(
      'The default number of DPUs to use for executors. An executor is the smallest unit of compute that a notebook session can request from Athena. The default is 1.',
    ),
  ),
  'AdditionalConfigs?': type(ParametersMapSchema).and(
    type('unknown').describe(
      'Contains additional notebook engine <code>MAP&lt;string, string&gt;</code> parameter mappings in the form of key-value pairs. To specify an Athena notebook that the Jupyter server will download and serve, specify a value for the <a>StartSessionRequest$NotebookVersion</a> field, and then add a key named <code>NotebookId</code> to <code>AdditionalConfigs</code> that has the value of the Athena notebook ID.',
    ),
  ),
  'SparkProperties?': type(ParametersMapSchema).and(
    type('unknown').describe(
      'Specifies custom jar files and Spark properties for use cases like cluster encryption, table formats, and general Spark tuning.',
    ),
  ),
})
  .describe(
    'Contains data processing unit (DPU) configuration settings and parameter mappings for a notebook engine.',
  )
  .configure({ ref: 'EngineConfiguration' })

export type EngineConfiguration = typeof EngineConfigurationSchema.infer

export const SessionConfigurationSchema = type({
  'ExecutionRole?': type(RoleArnSchema).and(
    type('unknown').describe('The ARN of the execution role used for the session.'),
  ),
  'WorkingDirectory?': type(ResultOutputLocationSchema).and(
    type('unknown').describe('The Amazon S3 location that stores information for the notebook.'),
  ),
  'IdleTimeoutSeconds?': type(LongSchema).and(
    type('unknown').describe('The idle timeout in seconds for the session.'),
  ),
  'EncryptionConfiguration?': EncryptionConfigurationSchema,
})
  .describe('Contains session configuration information.')
  .configure({ ref: 'SessionConfiguration' })

export type SessionConfiguration = typeof SessionConfigurationSchema.infer

export const SessionStateSchema = type(
  "'CREATING' | 'CREATED' | 'IDLE' | 'BUSY' | 'TERMINATING' | 'TERMINATED' | 'DEGRADED' | 'FAILED'",
).configure({ ref: 'SessionState' })

export type SessionState = typeof SessionStateSchema.infer

export const SessionStatusSchema = type({
  'StartDateTime?': type(DateSchema).and(
    type('unknown').describe('The date and time that the session started.'),
  ),
  'LastModifiedDateTime?': type(DateSchema).and(
    type('unknown').describe('The most recent date and time that the session was modified.'),
  ),
  'EndDateTime?': type(DateSchema).and(
    type('unknown').describe('The date and time that the session ended.'),
  ),
  'IdleSinceDateTime?': type(DateSchema).and(
    type('unknown').describe(
      'The date and time starting at which the session became idle. Can be empty if the session is not currently idle.',
    ),
  ),
  'State?': type(SessionStateSchema).and(
    type('unknown').describe(
      '<p>The state of the session. A description of each state follows.</p> <p> <code>CREATING</code> - The session is being started, including acquiring resources.</p> <p> <code>CREATED</code> - The session has been started.</p> <p> <code>IDLE</code> - The session is able to accept a calculation.</p> <p> <code>BUSY</code> - The session is processing another task and is unable to accept a calculation.</p> <p> <code>TERMINATING</code> - The session is in the process of shutting down.</p> <p> <code>TERMINATED</code> - The session and its resources are no longer running.</p> <p> <code>DEGRADED</code> - The session has no healthy coordinators.</p> <p> <code>FAILED</code> - Due to a failure, the session and its resources are no longer running.</p>',
    ),
  ),
  'StateChangeReason?': type(DescriptionStringSchema).and(
    type('unknown').describe(
      'The reason for the session state change (for example, canceled because the session was terminated).',
    ),
  ),
})
  .describe('Contains information about the status of a session.')
  .configure({ ref: 'SessionStatus' })

export type SessionStatus = typeof SessionStatusSchema.infer

export const SessionStatisticsSchema = type({
  'DpuExecutionInMillis?': type(LongSchema).and(
    type('unknown').describe(
      'The data processing unit execution time for a session in milliseconds.',
    ),
  ),
})
  .describe('Contains statistics for a session.')
  .configure({ ref: 'SessionStatistics' })

export type SessionStatistics = typeof SessionStatisticsSchema.infer

export const GetSessionResponseSchema = type({
  'SessionId?': type(SessionIdSchema).and(type('unknown').describe('The session ID.')),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('The session description.'),
  ),
  'WorkGroup?': type(WorkGroupNameSchema).and(
    type('unknown').describe('The workgroup to which the session belongs.'),
  ),
  'EngineVersion?': type(NameStringSchema).and(
    type('unknown').describe(
      'The engine version used by the session (for example, <code>PySpark engine version 3</code>). You can get a list of engine versions by calling <a>ListEngineVersions</a>.',
    ),
  ),
  'EngineConfiguration?': type(EngineConfigurationSchema).and(
    type('unknown').describe('Contains engine configuration information like DPU usage.'),
  ),
  'NotebookVersion?': type(NameStringSchema).and(type('unknown').describe('The notebook version.')),
  'SessionConfiguration?': type(SessionConfigurationSchema).and(
    type('unknown').describe(
      'Contains the workgroup configuration information used by the session.',
    ),
  ),
  'Status?': type(SessionStatusSchema).and(
    type('unknown').describe('Contains information about the status of the session.'),
  ),
  'Statistics?': type(SessionStatisticsSchema).and(
    type('unknown').describe('Contains the DPU execution time.'),
  ),
}).configure({ ref: 'GetSessionResponse' })

export type GetSessionResponse = typeof GetSessionResponseSchema.infer

export const GetSessionRequestSchema = type({
  SessionId: type(SessionIdSchema).and(type('unknown').describe('The session ID.')),
}).configure({ ref: 'GetSessionRequest' })

export type GetSessionRequest = typeof GetSessionRequestSchema.infer

export const GetSessionStatusResponseSchema = type({
  'SessionId?': type(SessionIdSchema).and(type('unknown').describe('The session ID.')),
  'Status?': type(SessionStatusSchema).and(
    type('unknown').describe('Contains information about the status of the session.'),
  ),
}).configure({ ref: 'GetSessionStatusResponse' })

export type GetSessionStatusResponse = typeof GetSessionStatusResponseSchema.infer

export const GetSessionStatusRequestSchema = type({
  SessionId: type(SessionIdSchema).and(type('unknown').describe('The session ID.')),
}).configure({ ref: 'GetSessionStatusRequest' })

export type GetSessionStatusRequest = typeof GetSessionStatusRequestSchema.infer

export const TableTypeStringSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'TableTypeString' })

export type TableTypeString = typeof TableTypeStringSchema.infer

export const TypeStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
  .configure({ ref: 'TypeString' })

export type TypeString = typeof TypeStringSchema.infer

export const CommentStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'CommentString' })

export type CommentString = typeof CommentStringSchema.infer

export const ColumnSchema = type({
  Name: type(NameStringSchema).and(type('unknown').describe('The name of the column.')),
  'Type?': type(TypeStringSchema).and(type('unknown').describe('The data type of the column.')),
  'Comment?': type(CommentStringSchema).and(
    type('unknown').describe('Optional information about the column.'),
  ),
})
  .describe('Contains metadata for a column in a table.')
  .configure({ ref: 'Column' })

export type Column = typeof ColumnSchema.infer

export const ColumnListSchema = type(ColumnSchema).array().configure({ ref: 'ColumnList' })

export type ColumnList = typeof ColumnListSchema.infer

export const TableMetadataSchema = type({
  Name: type(NameStringSchema).and(type('unknown').describe('The name of the table.')),
  'CreateTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that the table was created.'),
  ),
  'LastAccessTime?': type(TimestampSchema).and(
    type('unknown').describe('The last time the table was accessed.'),
  ),
  'TableType?': type(TableTypeStringSchema).and(
    type('unknown').describe(
      'The type of table. In Athena, only <code>EXTERNAL_TABLE</code> is supported.',
    ),
  ),
  'Columns?': type(ColumnListSchema).and(
    type('unknown').describe('A list of the columns in the table.'),
  ),
  'PartitionKeys?': type(ColumnListSchema).and(
    type('unknown').describe('A list of the partition keys in the table.'),
  ),
  'Parameters?': type(ParametersMapSchema).and(
    type('unknown').describe('A set of custom key/value pairs for table properties.'),
  ),
})
  .describe('Contains metadata for a table.')
  .configure({ ref: 'TableMetadata' })

export type TableMetadata = typeof TableMetadataSchema.infer

export const GetTableMetadataOutputSchema = type({
  'TableMetadata?': type(TableMetadataSchema).and(
    type('unknown').describe('An object that contains table metadata.'),
  ),
}).configure({ ref: 'GetTableMetadataOutput' })

export type GetTableMetadataOutput = typeof GetTableMetadataOutputSchema.infer

export const GetTableMetadataInputSchema = type({
  CatalogName: type(CatalogNameStringSchema).and(
    type('unknown').describe(
      'The name of the data catalog that contains the database and table metadata to return.',
    ),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the database that contains the table metadata to return.',
    ),
  ),
  TableName: type(NameStringSchema).and(
    type('unknown').describe('The name of the table for which metadata is returned.'),
  ),
}).configure({ ref: 'GetTableMetadataInput' })

export type GetTableMetadataInput = typeof GetTableMetadataInputSchema.infer

export const WorkGroupStateSchema = type("'ENABLED' | 'DISABLED'").configure({
  ref: 'WorkGroupState',
})

export type WorkGroupState = typeof WorkGroupStateSchema.infer

export const WorkGroupSchema = type({
  Name: type(WorkGroupNameSchema).and(type('unknown').describe('The workgroup name.')),
  'State?': type(WorkGroupStateSchema).and(
    type('unknown').describe('The state of the workgroup: ENABLED or DISABLED.'),
  ),
  'Configuration?': type(WorkGroupConfigurationSchema).and(
    type('unknown').describe(
      'The configuration of the workgroup, which includes the location in Amazon S3 where query and calculation results are stored, the encryption configuration, if any, used for query and calculation results; whether the Amazon CloudWatch Metrics are enabled for the workgroup; whether workgroup settings override client-side settings; and the data usage limits for the amount of data scanned per query or per workgroup. The workgroup settings override is specified in <code>EnforceWorkGroupConfiguration</code> (true/false) in the <code>WorkGroupConfiguration</code>. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a>.',
    ),
  ),
  'Description?': type(WorkGroupDescriptionStringSchema).and(
    type('unknown').describe('The workgroup description.'),
  ),
  'CreationTime?': type(DateSchema).and(
    type('unknown').describe('The date and time the workgroup was created.'),
  ),
})
  .describe(
    'A workgroup, which contains a name, description, creation time, state, and other configuration, listed under <a>WorkGroup$Configuration</a>. Each workgroup enables you to isolate queries for you or your group of users from other queries in the same account, to configure the query results location and the encryption configuration (known as workgroup settings), to enable sending query metrics to Amazon CloudWatch, and to establish per-query data usage control limits for all queries in a workgroup. The workgroup settings override is specified in <code>EnforceWorkGroupConfiguration</code> (true/false) in the <code>WorkGroupConfiguration</code>. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a>.',
  )
  .configure({ ref: 'WorkGroup' })

export type WorkGroup = typeof WorkGroupSchema.infer

export const GetWorkGroupOutputSchema = type({
  'WorkGroup?': type(WorkGroupSchema).and(
    type('unknown').describe('Information about the workgroup.'),
  ),
}).configure({ ref: 'GetWorkGroupOutput' })

export type GetWorkGroupOutput = typeof GetWorkGroupOutputSchema.infer

export const GetWorkGroupInputSchema = type({
  WorkGroup: type(WorkGroupNameSchema).and(type('unknown').describe('The name of the workgroup.')),
}).configure({ ref: 'GetWorkGroupInput' })

export type GetWorkGroupInput = typeof GetWorkGroupInputSchema.infer

export const ImportNotebookOutputSchema = type({
  'NotebookId?': type(NotebookIdSchema).and(
    type('unknown').describe('The ID assigned to the imported notebook.'),
  ),
}).configure({ ref: 'ImportNotebookOutput' })

export type ImportNotebookOutput = typeof ImportNotebookOutputSchema.infer

export const ImportNotebookInputSchema = type({
  WorkGroup: type(WorkGroupNameSchema).and(
    type('unknown').describe('The name of the Spark enabled workgroup to import the notebook to.'),
  ),
  Name: type(NotebookNameSchema).and(
    type('unknown').describe('The name of the notebook to import.'),
  ),
  Payload: type(PayloadSchema).and(
    type('unknown').describe('The notebook content to be imported.'),
  ),
  Type: type(NotebookTypeSchema).and(
    type('unknown').describe(
      'The notebook content type. Currently, the only valid type is <code>IPYNB</code>.',
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      '<p>A unique case-sensitive string used to ensure the request to import the notebook is idempotent (executes only once).</p> <important> <p>This token is listed as not required because Amazon Web Services SDKs (for example the Amazon Web Services SDK for Java) auto-generate the token for you. If you are not using the Amazon Web Services SDK or the Amazon Web Services CLI, you must provide this token or the action will fail.</p> </important>',
    ),
  ),
}).configure({ ref: 'ImportNotebookInput' })

export type ImportNotebookInput = typeof ImportNotebookInputSchema.infer

export const SupportedDPUSizeListSchema = type(IntegerSchema)
  .array()
  .configure({ ref: 'SupportedDPUSizeList' })

export type SupportedDPUSizeList = typeof SupportedDPUSizeListSchema.infer

export const ApplicationDPUSizesSchema = type({
  'ApplicationRuntimeId?': type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the supported application runtime (for example, <code>Athena notebook version 1</code>).',
    ),
  ),
  'SupportedDPUSizes?': type(SupportedDPUSizeListSchema).and(
    type('unknown').describe(
      'A list of the supported DPU sizes that the application runtime supports.',
    ),
  ),
})
  .describe('Contains the application runtime IDs and their supported DPU sizes.')
  .configure({ ref: 'ApplicationDPUSizes' })

export type ApplicationDPUSizes = typeof ApplicationDPUSizesSchema.infer

export const ApplicationDPUSizesListSchema = type(ApplicationDPUSizesSchema)
  .array()
  .configure({ ref: 'ApplicationDPUSizesList' })

export type ApplicationDPUSizesList = typeof ApplicationDPUSizesListSchema.infer

export const ListApplicationDPUSizesOutputSchema = type({
  'ApplicationDPUSizes?': type(ApplicationDPUSizesListSchema).and(
    type('unknown').describe(
      'A list of the supported DPU sizes that the application runtime supports.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
    ),
  ),
}).configure({ ref: 'ListApplicationDPUSizesOutput' })

export type ListApplicationDPUSizesOutput = typeof ListApplicationDPUSizesOutputSchema.infer

export const MaxApplicationDPUSizesCountSchema = type(
  'number.integer >= 1 & number.integer <= 100',
).configure({ ref: 'MaxApplicationDPUSizesCount' })

export type MaxApplicationDPUSizesCount = typeof MaxApplicationDPUSizesCountSchema.infer

export const ListApplicationDPUSizesInputSchema = type({
  'MaxResults?': type(MaxApplicationDPUSizesCountSchema).and(
    type('unknown').describe('Specifies the maximum number of results to return.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated.',
    ),
  ),
}).configure({ ref: 'ListApplicationDPUSizesInput' })

export type ListApplicationDPUSizesInput = typeof ListApplicationDPUSizesInputSchema.infer

export const SessionManagerTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'SessionManagerToken' })

export type SessionManagerToken = typeof SessionManagerTokenSchema.infer

export const CalculationSummarySchema = type({
  'CalculationExecutionId?': type(CalculationExecutionIdSchema).and(
    type('unknown').describe('The calculation execution UUID.'),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('A description of the calculation.'),
  ),
  'Status?': type(CalculationStatusSchema).and(
    type('unknown').describe('Contains information about the status of the calculation.'),
  ),
})
  .describe('Summary information for a notebook calculation.')
  .configure({ ref: 'CalculationSummary' })

export type CalculationSummary = typeof CalculationSummarySchema.infer

export const CalculationsListSchema = type(type(CalculationSummarySchema).array())
  .and(type('0 <= unknown[] <= 100'))
  .configure({ ref: 'CalculationsList' })

export type CalculationsList = typeof CalculationsListSchema.infer

export const ListCalculationExecutionsResponseSchema = type({
  'NextToken?': type(SessionManagerTokenSchema).and(
    type('unknown').describe(
      'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
    ),
  ),
  'Calculations?': type(CalculationsListSchema).and(
    type('unknown').describe('A list of <a>CalculationSummary</a> objects.'),
  ),
}).configure({ ref: 'ListCalculationExecutionsResponse' })

export type ListCalculationExecutionsResponse = typeof ListCalculationExecutionsResponseSchema.infer

export const MaxCalculationsCountSchema = type(
  'number.integer >= 1 & number.integer <= 100',
).configure({ ref: 'MaxCalculationsCount' })

export type MaxCalculationsCount = typeof MaxCalculationsCountSchema.infer

export const ListCalculationExecutionsRequestSchema = type({
  SessionId: type(SessionIdSchema).and(type('unknown').describe('The session ID.')),
  'StateFilter?': type(CalculationExecutionStateSchema).and(
    type('unknown').describe(
      '<p>A filter for a specific calculation execution state. A description of each state follows.</p> <p> <code>CREATING</code> - The calculation is in the process of being created.</p> <p> <code>CREATED</code> - The calculation has been created and is ready to run.</p> <p> <code>QUEUED</code> - The calculation has been queued for processing.</p> <p> <code>RUNNING</code> - The calculation is running.</p> <p> <code>CANCELING</code> - A request to cancel the calculation has been received and the system is working to stop it.</p> <p> <code>CANCELED</code> - The calculation is no longer running as the result of a cancel request.</p> <p> <code>COMPLETED</code> - The calculation has completed without error.</p> <p> <code>FAILED</code> - The calculation failed and is no longer running.</p>',
    ),
  ),
  'MaxResults?': type(MaxCalculationsCountSchema).and(
    type('unknown').describe('The maximum number of calculation executions to return.'),
  ),
  'NextToken?': type(SessionManagerTokenSchema).and(
    type('unknown').describe(
      'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
    ),
  ),
}).configure({ ref: 'ListCalculationExecutionsRequest' })

export type ListCalculationExecutionsRequest = typeof ListCalculationExecutionsRequestSchema.infer

export const CapacityReservationsListSchema = type(CapacityReservationSchema)
  .array()
  .configure({ ref: 'CapacityReservationsList' })

export type CapacityReservationsList = typeof CapacityReservationsListSchema.infer

export const ListCapacityReservationsOutputSchema = type({
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the NextToken from the response object of the previous page call.',
    ),
  ),
  CapacityReservations: type(CapacityReservationsListSchema).and(
    type('unknown').describe('The capacity reservations for the current account.'),
  ),
}).configure({ ref: 'ListCapacityReservationsOutput' })

export type ListCapacityReservationsOutput = typeof ListCapacityReservationsOutputSchema.infer

export const MaxCapacityReservationsCountSchema = type(
  'number.integer >= 1 & number.integer <= 50',
).configure({ ref: 'MaxCapacityReservationsCount' })

export type MaxCapacityReservationsCount = typeof MaxCapacityReservationsCountSchema.infer

export const ListCapacityReservationsInputSchema = type({
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated.',
    ),
  ),
  'MaxResults?': type(MaxCapacityReservationsCountSchema).and(
    type('unknown').describe('Specifies the maximum number of results to return.'),
  ),
}).configure({ ref: 'ListCapacityReservationsInput' })

export type ListCapacityReservationsInput = typeof ListCapacityReservationsInputSchema.infer

export const DataCatalogSummarySchema = type({
  'CatalogName?': type(CatalogNameStringSchema).and(
    type('unknown').describe(
      'The name of the data catalog. The catalog name is unique for the Amazon Web Services account and can use a maximum of 127 alphanumeric, underscore, at sign, or hyphen characters. The remainder of the length constraint of 256 is reserved for use by Athena.',
    ),
  ),
  'Type?': type(DataCatalogTypeSchema).and(type('unknown').describe('The data catalog type.')),
})
  .describe('The summary information for the data catalog, which includes its name and type.')
  .configure({ ref: 'DataCatalogSummary' })

export type DataCatalogSummary = typeof DataCatalogSummarySchema.infer

export const DataCatalogSummaryListSchema = type(DataCatalogSummarySchema)
  .array()
  .configure({ ref: 'DataCatalogSummaryList' })

export type DataCatalogSummaryList = typeof DataCatalogSummaryListSchema.infer

export const ListDataCatalogsOutputSchema = type({
  'DataCatalogsSummary?': type(DataCatalogSummaryListSchema).and(
    type('unknown').describe('A summary list of data catalogs.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the NextToken from the response object of the previous page call.',
    ),
  ),
}).configure({ ref: 'ListDataCatalogsOutput' })

export type ListDataCatalogsOutput = typeof ListDataCatalogsOutputSchema.infer

export const MaxDataCatalogsCountSchema = type(
  'number.integer >= 2 & number.integer <= 50',
).configure({ ref: 'MaxDataCatalogsCount' })

export type MaxDataCatalogsCount = typeof MaxDataCatalogsCountSchema.infer

export const ListDataCatalogsInputSchema = type({
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the NextToken from the response object of the previous page call.',
    ),
  ),
  'MaxResults?': type(MaxDataCatalogsCountSchema).and(
    type('unknown').describe('Specifies the maximum number of data catalogs to return.'),
  ),
}).configure({ ref: 'ListDataCatalogsInput' })

export type ListDataCatalogsInput = typeof ListDataCatalogsInputSchema.infer

export const DatabaseListSchema = type(DatabaseSchema).array().configure({ ref: 'DatabaseList' })

export type DatabaseList = typeof DatabaseListSchema.infer

export const ListDatabasesOutputSchema = type({
  'DatabaseList?': type(DatabaseListSchema).and(
    type('unknown').describe('A list of databases from a data catalog.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the NextToken from the response object of the previous page call.',
    ),
  ),
}).configure({ ref: 'ListDatabasesOutput' })

export type ListDatabasesOutput = typeof ListDatabasesOutputSchema.infer

export const MaxDatabasesCountSchema = type('number.integer >= 1 & number.integer <= 50').configure(
  { ref: 'MaxDatabasesCount' },
)

export type MaxDatabasesCount = typeof MaxDatabasesCountSchema.infer

export const ListDatabasesInputSchema = type({
  CatalogName: type(CatalogNameStringSchema).and(
    type('unknown').describe('The name of the data catalog that contains the databases to return.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
    ),
  ),
  'MaxResults?': type(MaxDatabasesCountSchema).and(
    type('unknown').describe('Specifies the maximum number of results to return.'),
  ),
}).configure({ ref: 'ListDatabasesInput' })

export type ListDatabasesInput = typeof ListDatabasesInputSchema.infer

export const EngineVersionsListSchema = type(type(EngineVersionSchema).array())
  .and(type('0 <= unknown[] <= 10'))
  .configure({ ref: 'EngineVersionsList' })

export type EngineVersionsList = typeof EngineVersionsListSchema.infer

export const ListEngineVersionsOutputSchema = type({
  'EngineVersions?': type(EngineVersionsListSchema).and(
    type('unknown').describe('A list of engine versions that are available to choose from.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
    ),
  ),
}).configure({ ref: 'ListEngineVersionsOutput' })

export type ListEngineVersionsOutput = typeof ListEngineVersionsOutputSchema.infer

export const MaxEngineVersionsCountSchema = type(
  'number.integer >= 1 & number.integer <= 10',
).configure({ ref: 'MaxEngineVersionsCount' })

export type MaxEngineVersionsCount = typeof MaxEngineVersionsCountSchema.infer

export const ListEngineVersionsInputSchema = type({
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
    ),
  ),
  'MaxResults?': type(MaxEngineVersionsCountSchema).and(
    type('unknown').describe('The maximum number of engine versions to return in this request.'),
  ),
}).configure({ ref: 'ListEngineVersionsInput' })

export type ListEngineVersionsInput = typeof ListEngineVersionsInputSchema.infer

export const ExecutorIdSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'))
  .configure({ ref: 'ExecutorId' })

export type ExecutorId = typeof ExecutorIdSchema.infer

export const ExecutorTypeSchema = type("'COORDINATOR' | 'GATEWAY' | 'WORKER'").configure({
  ref: 'ExecutorType',
})

export type ExecutorType = typeof ExecutorTypeSchema.infer

export const ExecutorStateSchema = type(
  "'CREATING' | 'CREATED' | 'REGISTERED' | 'TERMINATING' | 'TERMINATED' | 'FAILED'",
).configure({ ref: 'ExecutorState' })

export type ExecutorState = typeof ExecutorStateSchema.infer

export const ExecutorsSummarySchema = type({
  ExecutorId: type(ExecutorIdSchema).and(type('unknown').describe('The UUID of the executor.')),
  'ExecutorType?': type(ExecutorTypeSchema).and(
    type('unknown').describe(
      'The type of executor used for the application (<code>COORDINATOR</code>, <code>GATEWAY</code>, or <code>WORKER</code>).',
    ),
  ),
  'StartDateTime?': type(LongSchema).and(
    type('unknown').describe('The date and time that the executor started.'),
  ),
  'TerminationDateTime?': type(LongSchema).and(
    type('unknown').describe('The date and time that the executor was terminated.'),
  ),
  'ExecutorState?': type(ExecutorStateSchema).and(
    type('unknown').describe(
      '<p>The processing state of the executor. A description of each state follows.</p> <p> <code>CREATING</code> - The executor is being started, including acquiring resources.</p> <p> <code>CREATED</code> - The executor has been started.</p> <p> <code>REGISTERED</code> - The executor has been registered.</p> <p> <code>TERMINATING</code> - The executor is in the process of shutting down.</p> <p> <code>TERMINATED</code> - The executor is no longer running.</p> <p> <code>FAILED</code> - Due to a failure, the executor is no longer running.</p>',
    ),
  ),
  'ExecutorSize?': type(LongSchema).and(
    type('unknown').describe(
      'The smallest unit of compute that a session can request from Athena. Size is measured in data processing unit (DPU) values, a relative measure of processing power.',
    ),
  ),
})
  .describe('Contains summary information about an executor.')
  .configure({ ref: 'ExecutorsSummary' })

export type ExecutorsSummary = typeof ExecutorsSummarySchema.infer

export const ExecutorsSummaryListSchema = type(ExecutorsSummarySchema)
  .array()
  .configure({ ref: 'ExecutorsSummaryList' })

export type ExecutorsSummaryList = typeof ExecutorsSummaryListSchema.infer

export const ListExecutorsResponseSchema = type({
  SessionId: type(SessionIdSchema).and(type('unknown').describe('The session ID.')),
  'NextToken?': type(SessionManagerTokenSchema).and(
    type('unknown').describe(
      'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
    ),
  ),
  'ExecutorsSummary?': type(ExecutorsSummaryListSchema).and(
    type('unknown').describe('Contains summary information about the executor.'),
  ),
}).configure({ ref: 'ListExecutorsResponse' })

export type ListExecutorsResponse = typeof ListExecutorsResponseSchema.infer

export const MaxListExecutorsCountSchema = type(
  'number.integer >= 1 & number.integer <= 100',
).configure({ ref: 'MaxListExecutorsCount' })

export type MaxListExecutorsCount = typeof MaxListExecutorsCountSchema.infer

export const ListExecutorsRequestSchema = type({
  SessionId: type(SessionIdSchema).and(type('unknown').describe('The session ID.')),
  'ExecutorStateFilter?': type(ExecutorStateSchema).and(
    type('unknown').describe(
      '<p>A filter for a specific executor state. A description of each state follows.</p> <p> <code>CREATING</code> - The executor is being started, including acquiring resources.</p> <p> <code>CREATED</code> - The executor has been started.</p> <p> <code>REGISTERED</code> - The executor has been registered.</p> <p> <code>TERMINATING</code> - The executor is in the process of shutting down.</p> <p> <code>TERMINATED</code> - The executor is no longer running.</p> <p> <code>FAILED</code> - Due to a failure, the executor is no longer running.</p>',
    ),
  ),
  'MaxResults?': type(MaxListExecutorsCountSchema).and(
    type('unknown').describe('The maximum number of executors to return.'),
  ),
  'NextToken?': type(SessionManagerTokenSchema).and(
    type('unknown').describe(
      'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
    ),
  ),
}).configure({ ref: 'ListExecutorsRequest' })

export type ListExecutorsRequest = typeof ListExecutorsRequestSchema.infer

export const ListNamedQueriesOutputSchema = type({
  'NamedQueryIds?': type(NamedQueryIdListSchema).and(
    type('unknown').describe('The list of unique query IDs.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
    ),
  ),
}).configure({ ref: 'ListNamedQueriesOutput' })

export type ListNamedQueriesOutput = typeof ListNamedQueriesOutputSchema.infer

export const MaxNamedQueriesCountSchema = type(
  'number.integer >= 0 & number.integer <= 50',
).configure({ ref: 'MaxNamedQueriesCount' })

export type MaxNamedQueriesCount = typeof MaxNamedQueriesCountSchema.infer

export const ListNamedQueriesInputSchema = type({
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
    ),
  ),
  'MaxResults?': type(MaxNamedQueriesCountSchema).and(
    type('unknown').describe('The maximum number of queries to return in this request.'),
  ),
  'WorkGroup?': type(WorkGroupNameSchema).and(
    type('unknown').describe(
      'The name of the workgroup from which the named queries are being returned. If a workgroup is not specified, the saved queries for the primary workgroup are returned.',
    ),
  ),
}).configure({ ref: 'ListNamedQueriesInput' })

export type ListNamedQueriesInput = typeof ListNamedQueriesInputSchema.infer

export const NotebookMetadataArraySchema = type(NotebookMetadataSchema)
  .array()
  .configure({ ref: 'NotebookMetadataArray' })

export type NotebookMetadataArray = typeof NotebookMetadataArraySchema.infer

export const ListNotebookMetadataOutputSchema = type({
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
    ),
  ),
  'NotebookMetadataList?': type(NotebookMetadataArraySchema).and(
    type('unknown').describe('The list of notebook metadata for the specified workgroup.'),
  ),
}).configure({ ref: 'ListNotebookMetadataOutput' })

export type ListNotebookMetadataOutput = typeof ListNotebookMetadataOutputSchema.infer

export const FilterDefinitionSchema = type({
  'Name?': type(NotebookNameSchema).and(
    type('unknown').describe('The name of the notebook to search for.'),
  ),
})
  .describe('A string for searching notebook names.')
  .configure({ ref: 'FilterDefinition' })

export type FilterDefinition = typeof FilterDefinitionSchema.infer

export const MaxNotebooksCountSchema = type('number.integer >= 1 & number.integer <= 50').configure(
  { ref: 'MaxNotebooksCount' },
)

export type MaxNotebooksCount = typeof MaxNotebooksCountSchema.infer

export const ListNotebookMetadataInputSchema = type({
  'Filters?': type(FilterDefinitionSchema).and(type('unknown').describe('Search filter string.')),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated.',
    ),
  ),
  'MaxResults?': type(MaxNotebooksCountSchema).and(
    type('unknown').describe('Specifies the maximum number of results to return.'),
  ),
  WorkGroup: type(WorkGroupNameSchema).and(
    type('unknown').describe(
      'The name of the Spark enabled workgroup to retrieve notebook metadata for.',
    ),
  ),
}).configure({ ref: 'ListNotebookMetadataInput' })

export type ListNotebookMetadataInput = typeof ListNotebookMetadataInputSchema.infer

export const NotebookSessionSummarySchema = type({
  'SessionId?': type(SessionIdSchema).and(type('unknown').describe('The notebook session ID.')),
  'CreationTime?': type(DateSchema).and(
    type('unknown').describe('The time when the notebook session was created.'),
  ),
})
  .describe('Contains the notebook session ID and notebook session creation time.')
  .configure({ ref: 'NotebookSessionSummary' })

export type NotebookSessionSummary = typeof NotebookSessionSummarySchema.infer

export const NotebookSessionsListSchema = type(type(NotebookSessionSummarySchema).array())
  .and(type('0 <= unknown[] <= 10'))
  .describe('A list of notebook sessions.')
  .configure({ ref: 'NotebookSessionsList' })

export type NotebookSessionsList = typeof NotebookSessionsListSchema.infer

export const ListNotebookSessionsResponseSchema = type({
  NotebookSessionsList: type(NotebookSessionsListSchema).and(
    type('unknown').describe('A list of the sessions belonging to the notebook.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
    ),
  ),
}).configure({ ref: 'ListNotebookSessionsResponse' })

export type ListNotebookSessionsResponse = typeof ListNotebookSessionsResponseSchema.infer

export const MaxSessionsCountSchema = type('number.integer >= 1 & number.integer <= 100').configure(
  { ref: 'MaxSessionsCount' },
)

export type MaxSessionsCount = typeof MaxSessionsCountSchema.infer

export const ListNotebookSessionsRequestSchema = type({
  NotebookId: type(NotebookIdSchema).and(
    type('unknown').describe('The ID of the notebook to list sessions for.'),
  ),
  'MaxResults?': type(MaxSessionsCountSchema).and(
    type('unknown').describe('The maximum number of notebook sessions to return.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
    ),
  ),
}).configure({ ref: 'ListNotebookSessionsRequest' })

export type ListNotebookSessionsRequest = typeof ListNotebookSessionsRequestSchema.infer

export const PreparedStatementSummarySchema = type({
  'StatementName?': type(StatementNameSchema).and(
    type('unknown').describe('The name of the prepared statement.'),
  ),
  'LastModifiedTime?': type(DateSchema).and(
    type('unknown').describe('The last modified time of the prepared statement.'),
  ),
})
  .describe('The name and last modified time of the prepared statement.')
  .configure({ ref: 'PreparedStatementSummary' })

export type PreparedStatementSummary = typeof PreparedStatementSummarySchema.infer

export const PreparedStatementsListSchema = type(type(PreparedStatementSummarySchema).array())
  .and(type('0 <= unknown[] <= 50'))
  .configure({ ref: 'PreparedStatementsList' })

export type PreparedStatementsList = typeof PreparedStatementsListSchema.infer

export const ListPreparedStatementsOutputSchema = type({
  'PreparedStatements?': type(PreparedStatementsListSchema).and(
    type('unknown').describe('The list of prepared statements for the workgroup.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
    ),
  ),
}).configure({ ref: 'ListPreparedStatementsOutput' })

export type ListPreparedStatementsOutput = typeof ListPreparedStatementsOutputSchema.infer

export const MaxPreparedStatementsCountSchema = type(
  'number.integer >= 1 & number.integer <= 50',
).configure({ ref: 'MaxPreparedStatementsCount' })

export type MaxPreparedStatementsCount = typeof MaxPreparedStatementsCountSchema.infer

export const ListPreparedStatementsInputSchema = type({
  WorkGroup: type(WorkGroupNameSchema).and(
    type('unknown').describe('The workgroup to list the prepared statements for.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
    ),
  ),
  'MaxResults?': type(MaxPreparedStatementsCountSchema).and(
    type('unknown').describe('The maximum number of results to return in this request.'),
  ),
}).configure({ ref: 'ListPreparedStatementsInput' })

export type ListPreparedStatementsInput = typeof ListPreparedStatementsInputSchema.infer

export const ListQueryExecutionsOutputSchema = type({
  'QueryExecutionIds?': type(QueryExecutionIdListSchema).and(
    type('unknown').describe('The unique IDs of each query execution as an array of strings.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A token to be used by the next request if this request is truncated.',
    ),
  ),
}).configure({ ref: 'ListQueryExecutionsOutput' })

export type ListQueryExecutionsOutput = typeof ListQueryExecutionsOutputSchema.infer

export const MaxQueryExecutionsCountSchema = type(
  'number.integer >= 0 & number.integer <= 50',
).configure({ ref: 'MaxQueryExecutionsCount' })

export type MaxQueryExecutionsCount = typeof MaxQueryExecutionsCountSchema.infer

export const ListQueryExecutionsInputSchema = type({
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
    ),
  ),
  'MaxResults?': type(MaxQueryExecutionsCountSchema).and(
    type('unknown').describe('The maximum number of query executions to return in this request.'),
  ),
  'WorkGroup?': type(WorkGroupNameSchema).and(
    type('unknown').describe(
      'The name of the workgroup from which queries are being returned. If a workgroup is not specified, a list of available query execution IDs for the queries in the primary workgroup is returned.',
    ),
  ),
}).configure({ ref: 'ListQueryExecutionsInput' })

export type ListQueryExecutionsInput = typeof ListQueryExecutionsInputSchema.infer

export const SessionSummarySchema = type({
  'SessionId?': type(SessionIdSchema).and(type('unknown').describe('The session ID.')),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('The session description.'),
  ),
  'EngineVersion?': type(EngineVersionSchema).and(
    type('unknown').describe(
      'The engine version used by the session (for example, <code>PySpark engine version 3</code>).',
    ),
  ),
  'NotebookVersion?': type(NameStringSchema).and(type('unknown').describe('The notebook version.')),
  'Status?': type(SessionStatusSchema).and(
    type('unknown').describe('Contains information about the session status.'),
  ),
})
  .describe('Contains summary information about a session.')
  .configure({ ref: 'SessionSummary' })

export type SessionSummary = typeof SessionSummarySchema.infer

export const SessionsListSchema = type(type(SessionSummarySchema).array())
  .and(type('0 <= unknown[] <= 100'))
  .configure({ ref: 'SessionsList' })

export type SessionsList = typeof SessionsListSchema.infer

export const ListSessionsResponseSchema = type({
  'NextToken?': type(SessionManagerTokenSchema).and(
    type('unknown').describe(
      'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
    ),
  ),
  'Sessions?': type(SessionsListSchema).and(type('unknown').describe('A list of sessions.')),
}).configure({ ref: 'ListSessionsResponse' })

export type ListSessionsResponse = typeof ListSessionsResponseSchema.infer

export const ListSessionsRequestSchema = type({
  WorkGroup: type(WorkGroupNameSchema).and(
    type('unknown').describe('The workgroup to which the session belongs.'),
  ),
  'StateFilter?': type(SessionStateSchema).and(
    type('unknown').describe(
      '<p>A filter for a specific session state. A description of each state follows.</p> <p> <code>CREATING</code> - The session is being started, including acquiring resources.</p> <p> <code>CREATED</code> - The session has been started.</p> <p> <code>IDLE</code> - The session is able to accept a calculation.</p> <p> <code>BUSY</code> - The session is processing another task and is unable to accept a calculation.</p> <p> <code>TERMINATING</code> - The session is in the process of shutting down.</p> <p> <code>TERMINATED</code> - The session and its resources are no longer running.</p> <p> <code>DEGRADED</code> - The session has no healthy coordinators.</p> <p> <code>FAILED</code> - Due to a failure, the session and its resources are no longer running.</p>',
    ),
  ),
  'MaxResults?': type(MaxSessionsCountSchema).and(
    type('unknown').describe('The maximum number of sessions to return.'),
  ),
  'NextToken?': type(SessionManagerTokenSchema).and(
    type('unknown').describe(
      'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
    ),
  ),
}).configure({ ref: 'ListSessionsRequest' })

export type ListSessionsRequest = typeof ListSessionsRequestSchema.infer

export const TableMetadataListSchema = type(TableMetadataSchema)
  .array()
  .configure({ ref: 'TableMetadataList' })

export type TableMetadataList = typeof TableMetadataListSchema.infer

export const ListTableMetadataOutputSchema = type({
  'TableMetadataList?': type(TableMetadataListSchema).and(
    type('unknown').describe('A list of table metadata.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the NextToken from the response object of the previous page call.',
    ),
  ),
}).configure({ ref: 'ListTableMetadataOutput' })

export type ListTableMetadataOutput = typeof ListTableMetadataOutputSchema.infer

export const ExpressionStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'ExpressionString' })

export type ExpressionString = typeof ExpressionStringSchema.infer

export const MaxTableMetadataCountSchema = type(
  'number.integer >= 1 & number.integer <= 50',
).configure({ ref: 'MaxTableMetadataCount' })

export type MaxTableMetadataCount = typeof MaxTableMetadataCountSchema.infer

export const ListTableMetadataInputSchema = type({
  CatalogName: type(CatalogNameStringSchema).and(
    type('unknown').describe(
      'The name of the data catalog for which table metadata should be returned.',
    ),
  ),
  DatabaseName: type(NameStringSchema).and(
    type('unknown').describe(
      'The name of the database for which table metadata should be returned.',
    ),
  ),
  'Expression?': type(ExpressionStringSchema).and(
    type('unknown').describe(
      'A regex filter that pattern-matches table names. If no expression is supplied, metadata for all tables are listed.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the NextToken from the response object of the previous page call.',
    ),
  ),
  'MaxResults?': type(MaxTableMetadataCountSchema).and(
    type('unknown').describe('Specifies the maximum number of results to return.'),
  ),
}).configure({ ref: 'ListTableMetadataInput' })

export type ListTableMetadataInput = typeof ListTableMetadataInputSchema.infer

export const ListTagsForResourceOutputSchema = type({
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The list of tags associated with the specified resource.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A token to be used by the next request if this request is truncated.',
    ),
  ),
}).configure({ ref: 'ListTagsForResourceOutput' })

export type ListTagsForResourceOutput = typeof ListTagsForResourceOutputSchema.infer

export const AmazonResourceNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))
  .configure({ ref: 'AmazonResourceName' })

export type AmazonResourceName = typeof AmazonResourceNameSchema.infer

export const MaxTagsCountSchema = type('number.integer >= 75').configure({ ref: 'MaxTagsCount' })

export type MaxTagsCount = typeof MaxTagsCountSchema.infer

export const ListTagsForResourceInputSchema = type({
  ResourceARN: type(AmazonResourceNameSchema).and(
    type('unknown').describe('Lists the tags for the resource with the specified ARN.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no additional results for this request, where the request lists the tags for the resource with the specified ARN.',
    ),
  ),
  'MaxResults?': type(MaxTagsCountSchema).and(
    type('unknown').describe(
      'The maximum number of results to be returned per request that lists the tags for the resource.',
    ),
  ),
}).configure({ ref: 'ListTagsForResourceInput' })

export type ListTagsForResourceInput = typeof ListTagsForResourceInputSchema.infer

export const WorkGroupSummarySchema = type({
  'Name?': type(WorkGroupNameSchema).and(type('unknown').describe('The name of the workgroup.')),
  'State?': type(WorkGroupStateSchema).and(type('unknown').describe('The state of the workgroup.')),
  'Description?': type(WorkGroupDescriptionStringSchema).and(
    type('unknown').describe('The workgroup description.'),
  ),
  'CreationTime?': type(DateSchema).and(
    type('unknown').describe('The workgroup creation date and time.'),
  ),
  'EngineVersion?': type(EngineVersionSchema).and(
    type('unknown').describe(
      'The engine version setting for all queries on the workgroup. Queries on the <code>AmazonAthenaPreviewFunctionality</code> workgroup run on the preview engine regardless of this setting.',
    ),
  ),
})
  .describe(
    'The summary information for the workgroup, which includes its name, state, description, and the date and time it was created.',
  )
  .configure({ ref: 'WorkGroupSummary' })

export type WorkGroupSummary = typeof WorkGroupSummarySchema.infer

export const WorkGroupsListSchema = type(type(WorkGroupSummarySchema).array())
  .and(type('0 <= unknown[] <= 50'))
  .configure({ ref: 'WorkGroupsList' })

export type WorkGroupsList = typeof WorkGroupsListSchema.infer

export const ListWorkGroupsOutputSchema = type({
  'WorkGroups?': type(WorkGroupsListSchema).and(
    type('unknown').describe(
      'A list of <a>WorkGroupSummary</a> objects that include the names, descriptions, creation times, and states for each workgroup.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
    ),
  ),
}).configure({ ref: 'ListWorkGroupsOutput' })

export type ListWorkGroupsOutput = typeof ListWorkGroupsOutputSchema.infer

export const MaxWorkGroupsCountSchema = type(
  'number.integer >= 1 & number.integer <= 50',
).configure({ ref: 'MaxWorkGroupsCount' })

export type MaxWorkGroupsCount = typeof MaxWorkGroupsCountSchema.infer

export const ListWorkGroupsInputSchema = type({
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
    ),
  ),
  'MaxResults?': type(MaxWorkGroupsCountSchema).and(
    type('unknown').describe('The maximum number of workgroups to return in this request.'),
  ),
}).configure({ ref: 'ListWorkGroupsInput' })

export type ListWorkGroupsInput = typeof ListWorkGroupsInputSchema.infer

export const PutCapacityAssignmentConfigurationOutputSchema = type({}).configure({
  ref: 'PutCapacityAssignmentConfigurationOutput',
})

export type PutCapacityAssignmentConfigurationOutput =
  typeof PutCapacityAssignmentConfigurationOutputSchema.infer

export const PutCapacityAssignmentConfigurationInputSchema = type({
  CapacityReservationName: type(CapacityReservationNameSchema).and(
    type('unknown').describe(
      'The name of the capacity reservation to put a capacity assignment configuration for.',
    ),
  ),
  CapacityAssignments: type(CapacityAssignmentsListSchema).and(
    type('unknown').describe('The list of assignments for the capacity assignment configuration.'),
  ),
}).configure({ ref: 'PutCapacityAssignmentConfigurationInput' })

export type PutCapacityAssignmentConfigurationInput =
  typeof PutCapacityAssignmentConfigurationInputSchema.infer

export const StartCalculationExecutionResponseSchema = type({
  'CalculationExecutionId?': type(CalculationExecutionIdSchema).and(
    type('unknown').describe('The calculation execution UUID.'),
  ),
  'State?': type(CalculationExecutionStateSchema).and(
    type('unknown').describe(
      '<p> <code>CREATING</code> - The calculation is in the process of being created.</p> <p> <code>CREATED</code> - The calculation has been created and is ready to run.</p> <p> <code>QUEUED</code> - The calculation has been queued for processing.</p> <p> <code>RUNNING</code> - The calculation is running.</p> <p> <code>CANCELING</code> - A request to cancel the calculation has been received and the system is working to stop it.</p> <p> <code>CANCELED</code> - The calculation is no longer running as the result of a cancel request.</p> <p> <code>COMPLETED</code> - The calculation has completed without error.</p> <p> <code>FAILED</code> - The calculation failed and is no longer running.</p>',
    ),
  ),
}).configure({ ref: 'StartCalculationExecutionResponse' })

export type StartCalculationExecutionResponse = typeof StartCalculationExecutionResponseSchema.infer

export const CalculationConfigurationSchema = type({
  'CodeBlock?': type(CodeBlockSchema).and(
    type('unknown').describe('A string that contains the code for the calculation.'),
  ),
})
  .describe('Contains configuration information for the calculation.')
  .configure({ ref: 'CalculationConfiguration' })

export type CalculationConfiguration = typeof CalculationConfigurationSchema.infer

export const StartCalculationExecutionRequestSchema = type({
  SessionId: type(SessionIdSchema).and(type('unknown').describe('The session ID.')),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('A description of the calculation.'),
  ),
  'CalculationConfiguration?': type(CalculationConfigurationSchema).and(
    type('unknown').describe(
      'Contains configuration information for the calculation.Kepler Post GA Tasks : https://sim.amazon.com/issues/ATHENA-39828',
    ),
  ),
  'CodeBlock?': type(CodeBlockSchema).and(
    type('unknown').describe('A string that contains the code of the calculation.'),
  ),
  'ClientRequestToken?': type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      '<p>A unique case-sensitive string used to ensure the request to create the calculation is idempotent (executes only once). If another <code>StartCalculationExecutionRequest</code> is received, the same response is returned and another calculation is not created. If a parameter has changed, an error is returned.</p> <important> <p>This token is listed as not required because Amazon Web Services SDKs (for example the Amazon Web Services SDK for Java) auto-generate the token for users. If you are not using the Amazon Web Services SDK or the Amazon Web Services CLI, you must provide this token or the action will fail.</p> </important>',
    ),
  ),
}).configure({ ref: 'StartCalculationExecutionRequest' })

export type StartCalculationExecutionRequest = typeof StartCalculationExecutionRequestSchema.infer

export const StartQueryExecutionOutputSchema = type({
  'QueryExecutionId?': type(QueryExecutionIdSchema).and(
    type('unknown').describe('The unique ID of the query that ran as a result of this request.'),
  ),
}).configure({ ref: 'StartQueryExecutionOutput' })

export type StartQueryExecutionOutput = typeof StartQueryExecutionOutputSchema.infer

export const StartQueryExecutionInputSchema = type({
  QueryString: type(QueryStringSchema).and(
    type('unknown').describe('The SQL query statements to be executed.'),
  ),
  'ClientRequestToken?': type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      '<p>A unique case-sensitive string used to ensure the request to create the query is idempotent (executes only once). If another <code>StartQueryExecution</code> request is received, the same response is returned and another query is not created. If a parameter has changed, for example, the <code>QueryString</code>, an error is returned.</p> <important> <p>This token is listed as not required because Amazon Web Services SDKs (for example the Amazon Web Services SDK for Java) auto-generate the token for users. If you are not using the Amazon Web Services SDK or the Amazon Web Services CLI, you must provide this token or the action will fail.</p> </important>',
    ),
  ),
  'QueryExecutionContext?': type(QueryExecutionContextSchema).and(
    type('unknown').describe('The database within which the query executes.'),
  ),
  'ResultConfiguration?': type(ResultConfigurationSchema).and(
    type('unknown').describe(
      "Specifies information about where and how to save the results of the query execution. If the query runs in a workgroup, then workgroup's settings may override query settings. This affects the query results location. The workgroup settings override is specified in EnforceWorkGroupConfiguration (true/false) in the WorkGroupConfiguration. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a>.",
    ),
  ),
  'WorkGroup?': type(WorkGroupNameSchema).and(
    type('unknown').describe('The name of the workgroup in which the query is being started.'),
  ),
  'ExecutionParameters?': type(ExecutionParametersSchema).and(
    type('unknown').describe(
      'A list of values for the parameters in a query. The values are applied sequentially to the parameters in the query in the order in which the parameters occur.',
    ),
  ),
  'ResultReuseConfiguration?': type(ResultReuseConfigurationSchema).and(
    type('unknown').describe('Specifies the query result reuse behavior for the query.'),
  ),
}).configure({ ref: 'StartQueryExecutionInput' })

export type StartQueryExecutionInput = typeof StartQueryExecutionInputSchema.infer

export const StartSessionResponseSchema = type({
  'SessionId?': type(SessionIdSchema).and(type('unknown').describe('The session ID.')),
  'State?': type(SessionStateSchema).and(
    type('unknown').describe(
      '<p>The state of the session. A description of each state follows.</p> <p> <code>CREATING</code> - The session is being started, including acquiring resources.</p> <p> <code>CREATED</code> - The session has been started.</p> <p> <code>IDLE</code> - The session is able to accept a calculation.</p> <p> <code>BUSY</code> - The session is processing another task and is unable to accept a calculation.</p> <p> <code>TERMINATING</code> - The session is in the process of shutting down.</p> <p> <code>TERMINATED</code> - The session and its resources are no longer running.</p> <p> <code>DEGRADED</code> - The session has no healthy coordinators.</p> <p> <code>FAILED</code> - Due to a failure, the session and its resources are no longer running.</p>',
    ),
  ),
}).configure({ ref: 'StartSessionResponse' })

export type StartSessionResponse = typeof StartSessionResponseSchema.infer

export const SessionIdleTimeoutInMinutesSchema = type(
  'number.integer >= 1 & number.integer <= 480',
).configure({ ref: 'SessionIdleTimeoutInMinutes' })

export type SessionIdleTimeoutInMinutes = typeof SessionIdleTimeoutInMinutesSchema.infer

export const StartSessionRequestSchema = type({
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('The session description.'),
  ),
  WorkGroup: type(WorkGroupNameSchema).and(
    type('unknown').describe('The workgroup to which the session belongs.'),
  ),
  EngineConfiguration: type(EngineConfigurationSchema).and(
    type('unknown').describe(
      'Contains engine data processing unit (DPU) configuration settings and parameter mappings.',
    ),
  ),
  'NotebookVersion?': type(NameStringSchema).and(
    type('unknown').describe(
      'The notebook version. This value is supplied automatically for notebook sessions in the Athena console and is not required for programmatic session access. The only valid notebook version is <code>Athena notebook version 1</code>. If you specify a value for <code>NotebookVersion</code>, you must also specify a value for <code>NotebookId</code>. See <a>EngineConfiguration$AdditionalConfigs</a>.',
    ),
  ),
  'SessionIdleTimeoutInMinutes?': type(SessionIdleTimeoutInMinutesSchema).and(
    type('unknown').describe('The idle timeout in minutes for the session.'),
  ),
  'ClientRequestToken?': type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      '<p>A unique case-sensitive string used to ensure the request to create the session is idempotent (executes only once). If another <code>StartSessionRequest</code> is received, the same response is returned and another session is not created. If a parameter has changed, an error is returned.</p> <important> <p>This token is listed as not required because Amazon Web Services SDKs (for example the Amazon Web Services SDK for Java) auto-generate the token for users. If you are not using the Amazon Web Services SDK or the Amazon Web Services CLI, you must provide this token or the action will fail.</p> </important>',
    ),
  ),
}).configure({ ref: 'StartSessionRequest' })

export type StartSessionRequest = typeof StartSessionRequestSchema.infer

export const SessionAlreadyExistsExceptionSchema = type('unknown').configure({
  ref: 'SessionAlreadyExistsException',
})

export type SessionAlreadyExistsException = typeof SessionAlreadyExistsExceptionSchema.infer

export const StopCalculationExecutionResponseSchema = type({
  'State?': type(CalculationExecutionStateSchema).and(
    type('unknown').describe(
      '<p> <code>CREATING</code> - The calculation is in the process of being created.</p> <p> <code>CREATED</code> - The calculation has been created and is ready to run.</p> <p> <code>QUEUED</code> - The calculation has been queued for processing.</p> <p> <code>RUNNING</code> - The calculation is running.</p> <p> <code>CANCELING</code> - A request to cancel the calculation has been received and the system is working to stop it.</p> <p> <code>CANCELED</code> - The calculation is no longer running as the result of a cancel request.</p> <p> <code>COMPLETED</code> - The calculation has completed without error.</p> <p> <code>FAILED</code> - The calculation failed and is no longer running.</p>',
    ),
  ),
}).configure({ ref: 'StopCalculationExecutionResponse' })

export type StopCalculationExecutionResponse = typeof StopCalculationExecutionResponseSchema.infer

export const StopCalculationExecutionRequestSchema = type({
  CalculationExecutionId: type(CalculationExecutionIdSchema).and(
    type('unknown').describe('The calculation execution UUID.'),
  ),
}).configure({ ref: 'StopCalculationExecutionRequest' })

export type StopCalculationExecutionRequest = typeof StopCalculationExecutionRequestSchema.infer

export const StopQueryExecutionOutputSchema = type({}).configure({
  ref: 'StopQueryExecutionOutput',
})

export type StopQueryExecutionOutput = typeof StopQueryExecutionOutputSchema.infer

export const StopQueryExecutionInputSchema = type({
  QueryExecutionId: type(QueryExecutionIdSchema).and(
    type('unknown').describe('The unique ID of the query execution to stop.'),
  ),
}).configure({ ref: 'StopQueryExecutionInput' })

export type StopQueryExecutionInput = typeof StopQueryExecutionInputSchema.infer

export const TagResourceOutputSchema = type({}).configure({ ref: 'TagResourceOutput' })

export type TagResourceOutput = typeof TagResourceOutputSchema.infer

export const TagResourceInputSchema = type({
  ResourceARN: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'Specifies the ARN of the Athena resource to which tags are to be added.',
    ),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe(
      'A collection of one or more tags, separated by commas, to be added to an Athena resource.',
    ),
  ),
}).configure({ ref: 'TagResourceInput' })

export type TagResourceInput = typeof TagResourceInputSchema.infer

export const TerminateSessionResponseSchema = type({
  'State?': type(SessionStateSchema).and(
    type('unknown').describe(
      '<p>The state of the session. A description of each state follows.</p> <p> <code>CREATING</code> - The session is being started, including acquiring resources.</p> <p> <code>CREATED</code> - The session has been started.</p> <p> <code>IDLE</code> - The session is able to accept a calculation.</p> <p> <code>BUSY</code> - The session is processing another task and is unable to accept a calculation.</p> <p> <code>TERMINATING</code> - The session is in the process of shutting down.</p> <p> <code>TERMINATED</code> - The session and its resources are no longer running.</p> <p> <code>DEGRADED</code> - The session has no healthy coordinators.</p> <p> <code>FAILED</code> - Due to a failure, the session and its resources are no longer running.</p>',
    ),
  ),
}).configure({ ref: 'TerminateSessionResponse' })

export type TerminateSessionResponse = typeof TerminateSessionResponseSchema.infer

export const TerminateSessionRequestSchema = type({
  SessionId: type(SessionIdSchema).and(type('unknown').describe('The session ID.')),
}).configure({ ref: 'TerminateSessionRequest' })

export type TerminateSessionRequest = typeof TerminateSessionRequestSchema.infer

export const UntagResourceOutputSchema = type({}).configure({ ref: 'UntagResourceOutput' })

export type UntagResourceOutput = typeof UntagResourceOutputSchema.infer

export const TagKeyListSchema = type(TagKeySchema).array().configure({ ref: 'TagKeyList' })

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceInputSchema = type({
  ResourceARN: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'Specifies the ARN of the resource from which tags are to be removed.',
    ),
  ),
  TagKeys: type(TagKeyListSchema).and(
    type('unknown').describe(
      'A comma-separated list of one or more tag keys whose tags are to be removed from the specified resource.',
    ),
  ),
}).configure({ ref: 'UntagResourceInput' })

export type UntagResourceInput = typeof UntagResourceInputSchema.infer

export const UpdateCapacityReservationOutputSchema = type({}).configure({
  ref: 'UpdateCapacityReservationOutput',
})

export type UpdateCapacityReservationOutput = typeof UpdateCapacityReservationOutputSchema.infer

export const UpdateCapacityReservationInputSchema = type({
  TargetDpus: type(TargetDpusIntegerSchema).and(
    type('unknown').describe('The new number of requested data processing units.'),
  ),
  Name: type(CapacityReservationNameSchema).and(
    type('unknown').describe('The name of the capacity reservation.'),
  ),
}).configure({ ref: 'UpdateCapacityReservationInput' })

export type UpdateCapacityReservationInput = typeof UpdateCapacityReservationInputSchema.infer

export const UpdateDataCatalogOutputSchema = type({}).configure({ ref: 'UpdateDataCatalogOutput' })

export type UpdateDataCatalogOutput = typeof UpdateDataCatalogOutputSchema.infer

export const UpdateDataCatalogInputSchema = type({
  Name: type(CatalogNameStringSchema).and(
    type('unknown').describe(
      'The name of the data catalog to update. The catalog name must be unique for the Amazon Web Services account and can use a maximum of 127 alphanumeric, underscore, at sign, or hyphen characters. The remainder of the length constraint of 256 is reserved for use by Athena.',
    ),
  ),
  Type: type(DataCatalogTypeSchema).and(
    type('unknown').describe(
      'Specifies the type of data catalog to update. Specify <code>LAMBDA</code> for a federated catalog, <code>HIVE</code> for an external hive metastore, or <code>GLUE</code> for an Glue Data Catalog.',
    ),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('New or modified text that describes the data catalog.'),
  ),
  'Parameters?': type(ParametersMapSchema).and(
    type('unknown').describe(
      '<p>Specifies the Lambda function or functions to use for updating the data catalog. This is a mapping whose values depend on the catalog type. </p> <ul> <li> <p>For the <code>HIVE</code> data catalog type, use the following syntax. The <code>metadata-function</code> parameter is required. <code>The sdk-version</code> parameter is optional and defaults to the currently supported version.</p> <p> <code>metadata-function=<i>lambda_arn</i>, sdk-version=<i>version_number</i> </code> </p> </li> <li> <p>For the <code>LAMBDA</code> data catalog type, use one of the following sets of required parameters, but not both.</p> <ul> <li> <p>If you have one Lambda function that processes metadata and another for reading the actual data, use the following syntax. Both parameters are required.</p> <p> <code>metadata-function=<i>lambda_arn</i>, record-function=<i>lambda_arn</i> </code> </p> </li> <li> <p> If you have a composite Lambda function that processes both metadata and data, use the following syntax to specify your Lambda function.</p> <p> <code>function=<i>lambda_arn</i> </code> </p> </li> </ul> </li> </ul>',
    ),
  ),
}).configure({ ref: 'UpdateDataCatalogInput' })

export type UpdateDataCatalogInput = typeof UpdateDataCatalogInputSchema.infer

export const UpdateNamedQueryOutputSchema = type({}).configure({ ref: 'UpdateNamedQueryOutput' })

export type UpdateNamedQueryOutput = typeof UpdateNamedQueryOutputSchema.infer

export const NamedQueryDescriptionStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'NamedQueryDescriptionString' })

export type NamedQueryDescriptionString = typeof NamedQueryDescriptionStringSchema.infer

export const UpdateNamedQueryInputSchema = type({
  NamedQueryId: type(NamedQueryIdSchema).and(
    type('unknown').describe('The unique identifier (UUID) of the query.'),
  ),
  Name: type(NameStringSchema).and(type('unknown').describe('The name of the query.')),
  'Description?': type(NamedQueryDescriptionStringSchema).and(
    type('unknown').describe('The query description.'),
  ),
  QueryString: type(QueryStringSchema).and(
    type('unknown').describe('The contents of the query with all query statements.'),
  ),
}).configure({ ref: 'UpdateNamedQueryInput' })

export type UpdateNamedQueryInput = typeof UpdateNamedQueryInputSchema.infer

export const UpdateNotebookOutputSchema = type({}).configure({ ref: 'UpdateNotebookOutput' })

export type UpdateNotebookOutput = typeof UpdateNotebookOutputSchema.infer

export const UpdateNotebookInputSchema = type({
  NotebookId: type(NotebookIdSchema).and(
    type('unknown').describe('The ID of the notebook to update.'),
  ),
  Payload: type(PayloadSchema).and(
    type('unknown').describe('The updated content for the notebook.'),
  ),
  Type: type(NotebookTypeSchema).and(
    type('unknown').describe(
      'The notebook content type. Currently, the only valid type is <code>IPYNB</code>.',
    ),
  ),
  'SessionId?': type(SessionIdSchema).and(
    type('unknown').describe(
      'The active notebook session ID. Required if the notebook has an active session.',
    ),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      '<p>A unique case-sensitive string used to ensure the request to create the notebook is idempotent (executes only once).</p> <important> <p>This token is listed as not required because Amazon Web Services SDKs (for example the Amazon Web Services SDK for Java) auto-generate the token for you. If you are not using the Amazon Web Services SDK or the Amazon Web Services CLI, you must provide this token or the action will fail.</p> </important>',
    ),
  ),
}).configure({ ref: 'UpdateNotebookInput' })

export type UpdateNotebookInput = typeof UpdateNotebookInputSchema.infer

export const UpdateNotebookMetadataOutputSchema = type({}).configure({
  ref: 'UpdateNotebookMetadataOutput',
})

export type UpdateNotebookMetadataOutput = typeof UpdateNotebookMetadataOutputSchema.infer

export const UpdateNotebookMetadataInputSchema = type({
  NotebookId: type(NotebookIdSchema).and(
    type('unknown').describe('The ID of the notebook to update the metadata for.'),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      '<p>A unique case-sensitive string used to ensure the request to create the notebook is idempotent (executes only once).</p> <important> <p>This token is listed as not required because Amazon Web Services SDKs (for example the Amazon Web Services SDK for Java) auto-generate the token for you. If you are not using the Amazon Web Services SDK or the Amazon Web Services CLI, you must provide this token or the action will fail.</p> </important>',
    ),
  ),
  Name: type(NotebookNameSchema).and(
    type('unknown').describe('The name to update the notebook to.'),
  ),
}).configure({ ref: 'UpdateNotebookMetadataInput' })

export type UpdateNotebookMetadataInput = typeof UpdateNotebookMetadataInputSchema.infer

export const UpdatePreparedStatementOutputSchema = type({}).configure({
  ref: 'UpdatePreparedStatementOutput',
})

export type UpdatePreparedStatementOutput = typeof UpdatePreparedStatementOutputSchema.infer

export const UpdatePreparedStatementInputSchema = type({
  StatementName: type(StatementNameSchema).and(
    type('unknown').describe('The name of the prepared statement.'),
  ),
  WorkGroup: type(WorkGroupNameSchema).and(
    type('unknown').describe('The workgroup for the prepared statement.'),
  ),
  QueryStatement: type(QueryStringSchema).and(
    type('unknown').describe('The query string for the prepared statement.'),
  ),
  'Description?': type(DescriptionStringSchema).and(
    type('unknown').describe('The description of the prepared statement.'),
  ),
}).configure({ ref: 'UpdatePreparedStatementInput' })

export type UpdatePreparedStatementInput = typeof UpdatePreparedStatementInputSchema.infer

export const UpdateWorkGroupOutputSchema = type({}).configure({ ref: 'UpdateWorkGroupOutput' })

export type UpdateWorkGroupOutput = typeof UpdateWorkGroupOutputSchema.infer

export const ResultConfigurationUpdatesSchema = type({
  'OutputLocation?': type(ResultOutputLocationSchema).and(
    type('unknown').describe(
      'The location in Amazon S3 where your query and calculation results are stored, such as <code>s3://path/to/query/bucket/</code>. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/querying.html">Working with query results, recent queries, and output files</a>. If workgroup settings override client-side settings, then the query uses the location for the query results and the encryption configuration that are specified for the workgroup. The "workgroup settings override" is specified in <code>EnforceWorkGroupConfiguration</code> (true/false) in the <code>WorkGroupConfiguration</code>. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a>.',
    ),
  ),
  'RemoveOutputLocation?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'If set to "true", indicates that the previously-specified query results location (also known as a client-side setting) for queries in this workgroup should be ignored and set to null. If set to "false" or not set, and a value is present in the <code>OutputLocation</code> in <code>ResultConfigurationUpdates</code> (the client-side setting), the <code>OutputLocation</code> in the workgroup\'s <code>ResultConfiguration</code> will be updated with the new value. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/workgroups-settings-override.html">Workgroup Settings Override Client-Side Settings</a>.',
    ),
  ),
  'EncryptionConfiguration?': type(EncryptionConfigurationSchema).and(
    type('unknown').describe('The encryption configuration for query and calculation results.'),
  ),
  'RemoveEncryptionConfiguration?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'If set to "true", indicates that the previously-specified encryption configuration (also known as the client-side setting) for queries in this workgroup should be ignored and set to null. If set to "false" or not set, and a value is present in the <code>EncryptionConfiguration</code> in <code>ResultConfigurationUpdates</code> (the client-side setting), the <code>EncryptionConfiguration</code> in the workgroup\'s <code>ResultConfiguration</code> will be updated with the new value. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/workgroups-settings-override.html">Workgroup Settings Override Client-Side Settings</a>.',
    ),
  ),
  'ExpectedBucketOwner?': type(AwsAccountIdSchema).and(
    type('unknown').describe(
      '<p>The Amazon Web Services account ID that you expect to be the owner of the Amazon S3 bucket specified by <a>ResultConfiguration$OutputLocation</a>. If set, Athena uses the value for <code>ExpectedBucketOwner</code> when it makes Amazon S3 calls to your specified output location. If the <code>ExpectedBucketOwner</code> Amazon Web Services account ID does not match the actual owner of the Amazon S3 bucket, the call fails with a permissions error.</p> <p>If workgroup settings override client-side settings, then the query uses the <code>ExpectedBucketOwner</code> setting that is specified for the workgroup, and also uses the location for storing query results specified in the workgroup. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a> and <a href="https://docs.aws.amazon.com/athena/latest/ug/workgroups-settings-override.html">Workgroup Settings Override Client-Side Settings</a>.</p>',
    ),
  ),
  'RemoveExpectedBucketOwner?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'If set to "true", removes the Amazon Web Services account ID previously specified for <a>ResultConfiguration$ExpectedBucketOwner</a>. If set to "false" or not set, and a value is present in the <code>ExpectedBucketOwner</code> in <code>ResultConfigurationUpdates</code> (the client-side setting), the <code>ExpectedBucketOwner</code> in the workgroup\'s <code>ResultConfiguration</code> is updated with the new value. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/workgroups-settings-override.html">Workgroup Settings Override Client-Side Settings</a>.',
    ),
  ),
  'AclConfiguration?': type(AclConfigurationSchema).and(
    type('unknown').describe('The ACL configuration for the query results.'),
  ),
  'RemoveAclConfiguration?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'If set to <code>true</code>, indicates that the previously-specified ACL configuration for queries in this workgroup should be ignored and set to null. If set to <code>false</code> or not set, and a value is present in the <code>AclConfiguration</code> of <code>ResultConfigurationUpdates</code>, the <code>AclConfiguration</code> in the workgroup\'s <code>ResultConfiguration</code> is updated with the new value. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/workgroups-settings-override.html">Workgroup Settings Override Client-Side Settings</a>.',
    ),
  ),
})
  .describe(
    'The information about the updates in the query results, such as output location and encryption configuration for the query results.',
  )
  .configure({ ref: 'ResultConfigurationUpdates' })

export type ResultConfigurationUpdates = typeof ResultConfigurationUpdatesSchema.infer

export const WorkGroupConfigurationUpdatesSchema = type({
  'EnforceWorkGroupConfiguration?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'If set to "true", the settings for the workgroup override client-side settings. If set to "false" client-side settings are used. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/workgroups-settings-override.html">Workgroup Settings Override Client-Side Settings</a>.',
    ),
  ),
  'ResultConfigurationUpdates?': type(ResultConfigurationUpdatesSchema).and(
    type('unknown').describe(
      'The result configuration information about the queries in this workgroup that will be updated. Includes the updated results location and an updated option for encrypting query results.',
    ),
  ),
  'PublishCloudWatchMetricsEnabled?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'Indicates whether this workgroup enables publishing metrics to Amazon CloudWatch.',
    ),
  ),
  'BytesScannedCutoffPerQuery?': type(BytesScannedCutoffValueSchema).and(
    type('unknown').describe(
      'The upper limit (cutoff) for the amount of bytes a single query in a workgroup is allowed to scan.',
    ),
  ),
  'RemoveBytesScannedCutoffPerQuery?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'Indicates that the data usage control limit per query is removed. <a>WorkGroupConfiguration$BytesScannedCutoffPerQuery</a> ',
    ),
  ),
  'RequesterPaysEnabled?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'If set to <code>true</code>, allows members assigned to a workgroup to specify Amazon S3 Requester Pays buckets in queries. If set to <code>false</code>, workgroup members cannot query data from Requester Pays buckets, and queries that retrieve data from Requester Pays buckets cause an error. The default is <code>false</code>. For more information about Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/RequesterPaysBuckets.html">Requester Pays Buckets</a> in the <i>Amazon Simple Storage Service Developer Guide</i>.',
    ),
  ),
  'EngineVersion?': type(EngineVersionSchema).and(
    type('unknown').describe(
      'The engine version requested when a workgroup is updated. After the update, all queries on the workgroup run on the requested engine version. If no value was previously set, the default is Auto. Queries on the <code>AmazonAthenaPreviewFunctionality</code> workgroup run on the preview engine regardless of this setting.',
    ),
  ),
  'RemoveCustomerContentEncryptionConfiguration?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      'Removes content encryption configuration from an Apache Spark-enabled Athena workgroup.',
    ),
  ),
  'AdditionalConfiguration?': type(NameStringSchema).and(
    type('unknown').describe(
      'Contains a user defined string in JSON format for a Spark-enabled workgroup.',
    ),
  ),
  'ExecutionRole?': type(RoleArnSchema).and(
    type('unknown').describe('Contains the ARN of the execution role for the workgroup'),
  ),
  'CustomerContentEncryptionConfiguration?': CustomerContentEncryptionConfigurationSchema,
  'EnableMinimumEncryptionConfiguration?': type(BoxedBooleanSchema).and(
    type('unknown').describe(
      '<p>Enforces a minimal level of encryption for the workgroup for query and calculation results that are written to Amazon S3. When enabled, workgroup users can set encryption only to the minimum level set by the administrator or higher when they submit queries. This setting does not apply to Spark-enabled workgroups.</p> <p>The <code>EnforceWorkGroupConfiguration</code> setting takes precedence over the <code>EnableMinimumEncryptionConfiguration</code> flag. This means that if <code>EnforceWorkGroupConfiguration</code> is true, the <code>EnableMinimumEncryptionConfiguration</code> flag is ignored, and the workgroup configuration for encryption is used.</p>',
    ),
  ),
})
  .describe(
    'The configuration information that will be updated for this workgroup, which includes the location in Amazon S3 where query and calculation results are stored, the encryption option, if any, used for query results, whether the Amazon CloudWatch Metrics are enabled for the workgroup, whether the workgroup settings override the client-side settings, and the data usage limit for the amount of bytes scanned per query, if it is specified.',
  )
  .configure({ ref: 'WorkGroupConfigurationUpdates' })

export type WorkGroupConfigurationUpdates = typeof WorkGroupConfigurationUpdatesSchema.infer

export const UpdateWorkGroupInputSchema = type({
  WorkGroup: type(WorkGroupNameSchema).and(
    type('unknown').describe('The specified workgroup that will be updated.'),
  ),
  'Description?': type(WorkGroupDescriptionStringSchema).and(
    type('unknown').describe('The workgroup description.'),
  ),
  'ConfigurationUpdates?': type(WorkGroupConfigurationUpdatesSchema).and(
    type('unknown').describe('Contains configuration updates for an Athena SQL workgroup.'),
  ),
  'State?': type(WorkGroupStateSchema).and(
    type('unknown').describe('The workgroup state that will be updated for the given workgroup.'),
  ),
}).configure({ ref: 'UpdateWorkGroupInput' })

export type UpdateWorkGroupInput = typeof UpdateWorkGroupInputSchema.infer

export const KeyStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'KeyString' })

export type KeyString = typeof KeyStringSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
