import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const NameStringSchema = z.string().min(1).max(128)

export type NameString = z.infer<typeof NameStringSchema>

export const DescriptionStringSchema = z.string().min(1).max(1024)

export type DescriptionString = z.infer<typeof DescriptionStringSchema>

export const DatabaseStringSchema = z.string().min(1).max(255)

export type DatabaseString = z.infer<typeof DatabaseStringSchema>

export const QueryStringSchema = z.string().min(1).max(262144)

export type QueryString = z.infer<typeof QueryStringSchema>

export const NamedQueryIdSchema = z.string().regex(/\S+/).min(1).max(128)

export type NamedQueryId = z.infer<typeof NamedQueryIdSchema>

export const WorkGroupNameSchema = z.string().regex(/[a-zA-Z0-9._-]{1,128}/)

export type WorkGroupName = z.infer<typeof WorkGroupNameSchema>

export const NamedQuerySchema = z
  .object({
    Name: z.intersection(NameStringSchema, z.any().meta({ description: 'The query name.' })),
    Description: z
      .intersection(
        DescriptionStringSchema,
        z.any().meta({ description: 'The query description.' }),
      )
      .exactOptional(),
    Database: z.intersection(
      DatabaseStringSchema,
      z.any().meta({ description: 'The database to which the query belongs.' }),
    ),
    QueryString: z.intersection(
      QueryStringSchema,
      z.any().meta({ description: 'The SQL statements that make up the query.' }),
    ),
    NamedQueryId: z
      .intersection(
        NamedQueryIdSchema,
        z.any().meta({ description: 'The unique identifier of the query.' }),
      )
      .exactOptional(),
    WorkGroup: z
      .intersection(
        WorkGroupNameSchema,
        z.any().meta({ description: 'The name of the workgroup that contains the named query.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A query, where <code>QueryString</code> contains the SQL statements that make up the query.',
  })

export type NamedQuery = z.infer<typeof NamedQuerySchema>

export const NamedQueryListSchema = z.array(NamedQuerySchema)

export type NamedQueryList = z.infer<typeof NamedQueryListSchema>

export const ErrorCodeSchema = z
  .string()
  .min(1)
  .max(256)
  .meta({
    description:
      'The error code returned when the query execution failed to process, or when the processing request for the named query failed.',
  })

export type ErrorCode = z.infer<typeof ErrorCodeSchema>

export const ErrorMessageSchema = z.string()

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const UnprocessedNamedQueryIdSchema = z
  .object({
    NamedQueryId: z
      .intersection(
        NamedQueryIdSchema,
        z.any().meta({ description: 'The unique identifier of the named query.' }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(
        ErrorCodeSchema,
        z
          .any()
          .meta({
            description:
              'The error code returned when the processing request for the named query failed, if applicable.',
          }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        ErrorMessageSchema,
        z
          .any()
          .meta({
            description:
              'The error message returned when the processing request for the named query failed, if applicable.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a named query ID that could not be processed.' })

export type UnprocessedNamedQueryId = z.infer<typeof UnprocessedNamedQueryIdSchema>

export const UnprocessedNamedQueryIdListSchema = z.array(UnprocessedNamedQueryIdSchema)

export type UnprocessedNamedQueryIdList = z.infer<typeof UnprocessedNamedQueryIdListSchema>

export const BatchGetNamedQueryOutputSchema = z.object({
  NamedQueries: z
    .intersection(
      NamedQueryListSchema,
      z.any().meta({ description: 'Information about the named query IDs submitted.' }),
    )
    .exactOptional(),
  UnprocessedNamedQueryIds: z
    .intersection(
      UnprocessedNamedQueryIdListSchema,
      z.any().meta({ description: 'Information about provided query IDs.' }),
    )
    .exactOptional(),
})

export type BatchGetNamedQueryOutput = z.infer<typeof BatchGetNamedQueryOutputSchema>

export const NamedQueryIdListSchema = z.array(NamedQueryIdSchema).min(1).max(50)

export type NamedQueryIdList = z.infer<typeof NamedQueryIdListSchema>

export const BatchGetNamedQueryInputSchema = z
  .object({
    NamedQueryIds: z.intersection(
      NamedQueryIdListSchema,
      z.any().meta({ description: 'An array of query IDs.' }),
    ),
  })
  .meta({ description: 'Contains an array of named query IDs.' })

export type BatchGetNamedQueryInput = z.infer<typeof BatchGetNamedQueryInputSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const InvalidRequestExceptionSchema = z.any()

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const StatementNameSchema = z
  .string()
  .regex(/[a-zA-Z_][a-zA-Z0-9_@:]{1,256}/)
  .min(1)
  .max(256)

export type StatementName = z.infer<typeof StatementNameSchema>

export const DateSchema = z.iso.datetime({ offset: true })

export type Date = z.infer<typeof DateSchema>

export const PreparedStatementSchema = z
  .object({
    StatementName: z
      .intersection(
        StatementNameSchema,
        z.any().meta({ description: 'The name of the prepared statement.' }),
      )
      .exactOptional(),
    QueryStatement: z
      .intersection(
        QueryStringSchema,
        z.any().meta({ description: 'The query string for the prepared statement.' }),
      )
      .exactOptional(),
    WorkGroupName: z
      .intersection(
        WorkGroupNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the workgroup to which the prepared statement belongs.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionStringSchema,
        z.any().meta({ description: 'The description of the prepared statement.' }),
      )
      .exactOptional(),
    LastModifiedTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The last modified time of the prepared statement.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A prepared SQL statement for use with Athena.' })

export type PreparedStatement = z.infer<typeof PreparedStatementSchema>

export const PreparedStatementDetailsListSchema = z.array(PreparedStatementSchema)

export type PreparedStatementDetailsList = z.infer<typeof PreparedStatementDetailsListSchema>

export const UnprocessedPreparedStatementNameSchema = z
  .object({
    StatementName: z
      .intersection(
        StatementNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of a prepared statement that could not be returned due to an error.',
          }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(
        ErrorCodeSchema,
        z
          .any()
          .meta({
            description:
              'The error code returned when the request for the prepared statement failed.',
          }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        ErrorMessageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The error message containing the reason why the prepared statement could not be returned. The following error messages are possible:</p> <ul> <li> <p> <code>INVALID_INPUT</code> - The name of the prepared statement that was provided is not valid (for example, the name is too long).</p> </li> <li> <p> <code>STATEMENT_NOT_FOUND</code> - A prepared statement with the name provided could not be found.</p> </li> <li> <p> <code>UNAUTHORIZED</code> - The requester does not have permission to access the workgroup that contains the prepared statement.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The name of a prepared statement that could not be returned.' })

export type UnprocessedPreparedStatementName = z.infer<
  typeof UnprocessedPreparedStatementNameSchema
>

export const UnprocessedPreparedStatementNameListSchema = z.array(
  UnprocessedPreparedStatementNameSchema,
)

export type UnprocessedPreparedStatementNameList = z.infer<
  typeof UnprocessedPreparedStatementNameListSchema
>

export const BatchGetPreparedStatementOutputSchema = z.object({
  PreparedStatements: z
    .intersection(
      PreparedStatementDetailsListSchema,
      z.any().meta({ description: 'The list of prepared statements returned.' }),
    )
    .exactOptional(),
  UnprocessedPreparedStatementNames: z
    .intersection(
      UnprocessedPreparedStatementNameListSchema,
      z
        .any()
        .meta({
          description:
            'A list of one or more prepared statements that were requested but could not be returned.',
        }),
    )
    .exactOptional(),
})

export type BatchGetPreparedStatementOutput = z.infer<typeof BatchGetPreparedStatementOutputSchema>

export const PreparedStatementNameListSchema = z.array(StatementNameSchema)

export type PreparedStatementNameList = z.infer<typeof PreparedStatementNameListSchema>

export const BatchGetPreparedStatementInputSchema = z.object({
  PreparedStatementNames: z.intersection(
    PreparedStatementNameListSchema,
    z.any().meta({ description: 'A list of prepared statement names to return.' }),
  ),
  WorkGroup: z.intersection(
    WorkGroupNameSchema,
    z
      .any()
      .meta({ description: 'The name of the workgroup to which the prepared statements belong.' }),
  ),
})

export type BatchGetPreparedStatementInput = z.infer<typeof BatchGetPreparedStatementInputSchema>

export const QueryExecutionIdSchema = z.string().regex(/\S+/).min(1).max(128)

export type QueryExecutionId = z.infer<typeof QueryExecutionIdSchema>

export const StatementTypeSchema = z.enum(['DDL', 'DML', 'UTILITY'])

export type StatementType = z.infer<typeof StatementTypeSchema>

export const ResultOutputLocationSchema = z.string()

export type ResultOutputLocation = z.infer<typeof ResultOutputLocationSchema>

export const EncryptionOptionSchema = z.enum(['SSE_S3', 'SSE_KMS', 'CSE_KMS'])

export type EncryptionOption = z.infer<typeof EncryptionOptionSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const EncryptionConfigurationSchema = z
  .object({
    EncryptionOption: z.intersection(
      EncryptionOptionSchema,
      z
        .any()
        .meta({
          description:
            "<p>Indicates whether Amazon S3 server-side encryption with Amazon S3-managed keys (<code>SSE_S3</code>), server-side encryption with KMS-managed keys (<code>SSE_KMS</code>), or client-side encryption with KMS-managed keys (<code>CSE_KMS</code>) is used.</p> <p>If a query runs in a workgroup and the workgroup overrides client-side settings, then the workgroup's setting for encryption is used. It specifies whether query results must be encrypted, for all queries that run in this workgroup. </p>",
        }),
    ),
    KmsKey: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'For <code>SSE_KMS</code> and <code>CSE_KMS</code>, this is the KMS key ARN or ID.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'If query and calculation results are encrypted in Amazon S3, indicates the encryption option used (for example, <code>SSE_KMS</code> or <code>CSE_KMS</code>) and key information.',
  })

export type EncryptionConfiguration = z.infer<typeof EncryptionConfigurationSchema>

export const AwsAccountIdSchema = z
  .string()
  .regex(/^[0-9]+$/)
  .length(12)

export type AwsAccountId = z.infer<typeof AwsAccountIdSchema>

export const S3AclOptionSchema = z.literal('BUCKET_OWNER_FULL_CONTROL')

export type S3AclOption = z.infer<typeof S3AclOptionSchema>

export const AclConfigurationSchema = z
  .object({
    S3AclOption: z.intersection(
      S3AclOptionSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon S3 canned ACL that Athena should specify when storing query results. Currently the only supported canned ACL is <code>BUCKET_OWNER_FULL_CONTROL</code>. If a query runs in a workgroup and the workgroup overrides client-side settings, then the Amazon S3 canned ACL specified in the workgroup\'s settings is used for all queries that run in the workgroup. For more information about Amazon S3 canned ACLs, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/acl-overview.html#canned-acl">Canned ACL</a> in the <i>Amazon S3 User Guide</i>.',
        }),
    ),
  })
  .meta({
    description:
      'Indicates that an Amazon S3 canned ACL should be set to control ownership of stored query results. When Athena stores query results in Amazon S3, the canned ACL is set with the <code>x-amz-acl</code> request header. For more information about S3 Object Ownership, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/about-object-ownership.html#object-ownership-overview">Object Ownership settings</a> in the <i>Amazon S3 User Guide</i>.',
  })

export type AclConfiguration = z.infer<typeof AclConfigurationSchema>

export const ResultConfigurationSchema = z
  .object({
    OutputLocation: z
      .intersection(
        ResultOutputLocationSchema,
        z
          .any()
          .meta({
            description:
              'The location in Amazon S3 where your query and calculation results are stored, such as <code>s3://path/to/query/bucket/</code>. To run the query, you must specify the query results location using one of the ways: either for individual queries using either this setting (client-side), or in the workgroup, using <a>WorkGroupConfiguration</a>. If none of them is set, Athena issues an error that no output location is provided. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/querying.html">Working with query results, recent queries, and output files</a>. If workgroup settings override client-side settings, then the query uses the settings specified for the workgroup. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a>.',
          }),
      )
      .exactOptional(),
    EncryptionConfiguration: z
      .intersection(
        EncryptionConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'If query and calculation results are encrypted in Amazon S3, indicates the encryption option used (for example, <code>SSE_KMS</code> or <code>CSE_KMS</code>) and key information. This is a client-side setting. If workgroup settings override client-side settings, then the query uses the encryption configuration that is specified for the workgroup, and also uses the location for storing query results specified in the workgroup. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a> and <a href="https://docs.aws.amazon.com/athena/latest/ug/workgroups-settings-override.html">Workgroup Settings Override Client-Side Settings</a>.',
          }),
      )
      .exactOptional(),
    ExpectedBucketOwner: z
      .intersection(
        AwsAccountIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Web Services account ID that you expect to be the owner of the Amazon S3 bucket specified by <a>ResultConfiguration$OutputLocation</a>. If set, Athena uses the value for <code>ExpectedBucketOwner</code> when it makes Amazon S3 calls to your specified output location. If the <code>ExpectedBucketOwner</code> Amazon Web Services account ID does not match the actual owner of the Amazon S3 bucket, the call fails with a permissions error.</p> <p>This is a client-side setting. If workgroup settings override client-side settings, then the query uses the <code>ExpectedBucketOwner</code> setting that is specified for the workgroup, and also uses the location for storing query results specified in the workgroup. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a> and <a href="https://docs.aws.amazon.com/athena/latest/ug/workgroups-settings-override.html">Workgroup Settings Override Client-Side Settings</a>.</p>',
          }),
      )
      .exactOptional(),
    AclConfiguration: z
      .intersection(
        AclConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Indicates that an Amazon S3 canned ACL should be set to control ownership of stored query results. Currently the only supported canned ACL is <code>BUCKET_OWNER_FULL_CONTROL</code>. This is a client-side setting. If workgroup settings override client-side settings, then the query uses the ACL configuration that is specified for the workgroup, and also uses the location for storing query results specified in the workgroup. For more information, see <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a> and <a href="https://docs.aws.amazon.com/athena/latest/ug/workgroups-settings-override.html">Workgroup Settings Override Client-Side Settings</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The location in Amazon S3 where query and calculation results are stored and the encryption option, if any, used for query and calculation results. These are known as "client-side settings". If workgroup settings override client-side settings, then the query uses the workgroup settings.',
  })

export type ResultConfiguration = z.infer<typeof ResultConfigurationSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const AgeSchema = z.int().min(0).max(10080)

export type Age = z.infer<typeof AgeSchema>

export const ResultReuseByAgeConfigurationSchema = z
  .object({
    Enabled: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'True if previous query results can be reused when the query is run; otherwise, false. The default is false.',
        }),
    ),
    MaxAgeInMinutes: z
      .intersection(
        AgeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies, in minutes, the maximum age of a previous query result that Athena should consider for reuse. The default is 60.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies whether previous query results are reused, and if so, their maximum age.',
  })

export type ResultReuseByAgeConfiguration = z.infer<typeof ResultReuseByAgeConfigurationSchema>

export const ResultReuseConfigurationSchema = z
  .object({
    ResultReuseByAgeConfiguration: z
      .intersection(
        ResultReuseByAgeConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether previous query results are reused, and if so, their maximum age.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the query result reuse behavior for the query.' })

export type ResultReuseConfiguration = z.infer<typeof ResultReuseConfigurationSchema>

export const CatalogNameStringSchema = z.string().min(1).max(256)

export type CatalogNameString = z.infer<typeof CatalogNameStringSchema>

export const QueryExecutionContextSchema = z
  .object({
    Database: z
      .intersection(
        DatabaseStringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the database used in the query execution. The database must exist in the catalog.',
          }),
      )
      .exactOptional(),
    Catalog: z
      .intersection(
        CatalogNameStringSchema,
        z.any().meta({ description: 'The name of the data catalog used in the query execution.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The database and data catalog context in which the query execution occurs.',
  })

export type QueryExecutionContext = z.infer<typeof QueryExecutionContextSchema>

export const QueryExecutionStateSchema = z.enum([
  'QUEUED',
  'RUNNING',
  'SUCCEEDED',
  'FAILED',
  'CANCELLED',
])

export type QueryExecutionState = z.infer<typeof QueryExecutionStateSchema>

export const ErrorCategorySchema = z.int().min(1).max(3)

export type ErrorCategory = z.infer<typeof ErrorCategorySchema>

export const ErrorTypeSchema = z.int().min(0).max(9999)

export type ErrorType = z.infer<typeof ErrorTypeSchema>

export const AthenaErrorSchema = z
  .object({
    ErrorCategory: z
      .intersection(
        ErrorCategorySchema,
        z
          .any()
          .meta({
            description:
              '<p>An integer value that specifies the category of a query failure error. The following list shows the category for each integer value.</p> <p> <b>1</b> - System</p> <p> <b>2</b> - User</p> <p> <b>3</b> - Other</p>',
          }),
      )
      .exactOptional(),
    ErrorType: z
      .intersection(
        ErrorTypeSchema,
        z
          .any()
          .meta({
            description:
              'An integer value that provides specific information about an Athena query error. For the meaning of specific values, see the <a href="https://docs.aws.amazon.com/athena/latest/ug/error-reference.html#error-reference-error-type-reference">Error Type Reference</a> in the <i>Amazon Athena User Guide</i>.',
          }),
      )
      .exactOptional(),
    Retryable: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'True if the query might succeed if resubmitted.' }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Contains a short description of the error that occurred.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about an Athena query error. The <code>AthenaError</code> feature provides standardized error information to help you understand failed queries and take steps after a query failure occurs. <code>AthenaError</code> includes an <code>ErrorCategory</code> field that specifies whether the cause of the failed query is due to system error, user error, or other error.',
  })

export type AthenaError = z.infer<typeof AthenaErrorSchema>

export const QueryExecutionStatusSchema = z
  .object({
    State: z
      .intersection(
        QueryExecutionStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state of query execution. <code>QUEUED</code> indicates that the query has been submitted to the service, and Athena will execute the query as soon as resources are available. <code>RUNNING</code> indicates that the query is in execution phase. <code>SUCCEEDED</code> indicates that the query completed without errors. <code>FAILED</code> indicates that the query experienced an error and did not complete processing. <code>CANCELLED</code> indicates that a user input interrupted query execution.</p> <note> <p>Athena automatically retries your queries in cases of certain transient errors. As a result, you may see the query state transition from <code>RUNNING</code> or <code>FAILED</code> to <code>QUEUED</code>. </p> </note>',
          }),
      )
      .exactOptional(),
    StateChangeReason: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Further detail about the status of the query.' }),
      )
      .exactOptional(),
    SubmissionDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time that the query was submitted.' }),
      )
      .exactOptional(),
    CompletionDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time that the query completed.' }),
      )
      .exactOptional(),
    AthenaError: z
      .intersection(
        AthenaErrorSchema,
        z.any().meta({ description: 'Provides information about an Athena query error.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The completion date, current state, submission time, and state change reason (if applicable) for the query execution.',
  })

export type QueryExecutionStatus = z.infer<typeof QueryExecutionStatusSchema>

export const LongSchema = z.int()

export type Long = z.infer<typeof LongSchema>

export const ResultReuseInformationSchema = z
  .object({
    ReusedPreviousResult: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'True if a previous query result was reused; false if the result was generated from a new run of the query.',
        }),
    ),
  })
  .meta({
    description: 'Contains information about whether the result of a previous query was reused.',
  })

export type ResultReuseInformation = z.infer<typeof ResultReuseInformationSchema>

export const QueryExecutionStatisticsSchema = z
  .object({
    EngineExecutionTimeInMillis: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The number of milliseconds that the query took to execute.' }),
      )
      .exactOptional(),
    DataScannedInBytes: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The number of bytes in the data that was queried.' }),
      )
      .exactOptional(),
    DataManifestLocation: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The location and file name of a data manifest file. The manifest file is saved to the Athena query results location in Amazon S3. The manifest file tracks files that the query wrote to Amazon S3. If the query fails, the manifest file also tracks files that the query intended to write. The manifest is useful for identifying orphaned files resulting from a failed query. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/querying.html">Working with Query Results, Output Files, and Query History</a> in the <i>Amazon Athena User Guide</i>.',
          }),
      )
      .exactOptional(),
    TotalExecutionTimeInMillis: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({ description: 'The number of milliseconds that Athena took to run the query.' }),
      )
      .exactOptional(),
    QueryQueueTimeInMillis: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The number of milliseconds that the query was in your query queue waiting for resources. Note that if transient errors occur, Athena might automatically add the query back to the queue.',
          }),
      )
      .exactOptional(),
    QueryPlanningTimeInMillis: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The number of milliseconds that Athena took to plan the query processing flow. This includes the time spent retrieving table partitions from the data source. Note that because the query engine performs the query planning, query planning time is a subset of engine processing time.',
          }),
      )
      .exactOptional(),
    ServiceProcessingTimeInMillis: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The number of milliseconds that Athena took to finalize and publish the query results after the query engine finished running the query.',
          }),
      )
      .exactOptional(),
    ResultReuseInformation: z
      .intersection(
        ResultReuseInformationSchema,
        z
          .any()
          .meta({
            description:
              'Contains information about whether previous query results were reused for the query.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The amount of data scanned during the query execution and the amount of time that it took to execute, and the type of statement that was run.',
  })

export type QueryExecutionStatistics = z.infer<typeof QueryExecutionStatisticsSchema>

export const EngineVersionSchema = z
  .object({
    SelectedEngineVersion: z
      .intersection(
        NameStringSchema,
        z
          .any()
          .meta({
            description:
              'The engine version requested by the user. Possible values are determined by the output of <code>ListEngineVersions</code>, including AUTO. The default is AUTO.',
          }),
      )
      .exactOptional(),
    EffectiveEngineVersion: z
      .intersection(
        NameStringSchema,
        z
          .any()
          .meta({
            description:
              'Read only. The engine version on which the query runs. If the user requests a valid engine version other than Auto, the effective engine version is the same as the engine version that the user requested. If the user requests Auto, the effective engine version is chosen by Athena. When a request to update the engine version is made by a <code>CreateWorkGroup</code> or <code>UpdateWorkGroup</code> operation, the <code>EffectiveEngineVersion</code> field is ignored.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The Athena engine version for running queries, or the PySpark engine version for running sessions.',
  })

export type EngineVersion = z.infer<typeof EngineVersionSchema>

export const ExecutionParameterSchema = z.string().min(1).max(1024)

export type ExecutionParameter = z.infer<typeof ExecutionParameterSchema>

export const ExecutionParametersSchema = z.array(ExecutionParameterSchema).min(1)

export type ExecutionParameters = z.infer<typeof ExecutionParametersSchema>

export const QueryExecutionSchema = z
  .object({
    QueryExecutionId: z
      .intersection(
        QueryExecutionIdSchema,
        z.any().meta({ description: 'The unique identifier for each query execution.' }),
      )
      .exactOptional(),
    Query: z
      .intersection(
        QueryStringSchema,
        z.any().meta({ description: 'The SQL query statements which the query execution ran.' }),
      )
      .exactOptional(),
    StatementType: z
      .intersection(
        StatementTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of query statement that was run. <code>DDL</code> indicates DDL query statements. <code>DML</code> indicates DML (Data Manipulation Language) query statements, such as <code>CREATE TABLE AS SELECT</code>. <code>UTILITY</code> indicates query statements other than DDL and DML, such as <code>SHOW CREATE TABLE</code>, or <code>DESCRIBE TABLE</code>.',
          }),
      )
      .exactOptional(),
    ResultConfiguration: z
      .intersection(
        ResultConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The location in Amazon S3 where query and calculation results are stored and the encryption option, if any, used for query results. These are known as "client-side settings". If workgroup settings override client-side settings, then the query uses the location for the query results and the encryption configuration that are specified for the workgroup.',
          }),
      )
      .exactOptional(),
    ResultReuseConfiguration: z
      .intersection(
        ResultReuseConfigurationSchema,
        z
          .any()
          .meta({
            description: 'Specifies the query result reuse behavior that was used for the query.',
          }),
      )
      .exactOptional(),
    QueryExecutionContext: z
      .intersection(
        QueryExecutionContextSchema,
        z.any().meta({ description: 'The database in which the query execution occurred.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        QueryExecutionStatusSchema,
        z
          .any()
          .meta({
            description:
              'The completion date, current state, submission time, and state change reason (if applicable) for the query execution.',
          }),
      )
      .exactOptional(),
    Statistics: z
      .intersection(
        QueryExecutionStatisticsSchema,
        z
          .any()
          .meta({
            description:
              'Query execution statistics, such as the amount of data scanned, the amount of time that the query took to process, and the type of statement that was run.',
          }),
      )
      .exactOptional(),
    WorkGroup: z
      .intersection(
        WorkGroupNameSchema,
        z.any().meta({ description: 'The name of the workgroup in which the query ran.' }),
      )
      .exactOptional(),
    EngineVersion: z
      .intersection(
        EngineVersionSchema,
        z.any().meta({ description: 'The engine version that executed the query.' }),
      )
      .exactOptional(),
    ExecutionParameters: z
      .intersection(
        ExecutionParametersSchema,
        z
          .any()
          .meta({
            description:
              'A list of values for the parameters in a query. The values are applied sequentially to the parameters in the query in the order in which the parameters occur. The list of parameters is not returned in the response.',
          }),
      )
      .exactOptional(),
    SubstatementType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The kind of query statement that was run.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a single instance of a query execution.' })

export type QueryExecution = z.infer<typeof QueryExecutionSchema>

export const QueryExecutionListSchema = z.array(QueryExecutionSchema)

export type QueryExecutionList = z.infer<typeof QueryExecutionListSchema>

export const UnprocessedQueryExecutionIdSchema = z
  .object({
    QueryExecutionId: z
      .intersection(
        QueryExecutionIdSchema,
        z.any().meta({ description: 'The unique identifier of the query execution.' }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(
        ErrorCodeSchema,
        z
          .any()
          .meta({
            description:
              'The error code returned when the query execution failed to process, if applicable.',
          }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        ErrorMessageSchema,
        z
          .any()
          .meta({
            description:
              'The error message returned when the query execution failed to process, if applicable.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a query execution that failed to process.' })

export type UnprocessedQueryExecutionId = z.infer<typeof UnprocessedQueryExecutionIdSchema>

export const UnprocessedQueryExecutionIdListSchema = z.array(UnprocessedQueryExecutionIdSchema)

export type UnprocessedQueryExecutionIdList = z.infer<typeof UnprocessedQueryExecutionIdListSchema>

export const BatchGetQueryExecutionOutputSchema = z.object({
  QueryExecutions: z
    .intersection(
      QueryExecutionListSchema,
      z.any().meta({ description: 'Information about a query execution.' }),
    )
    .exactOptional(),
  UnprocessedQueryExecutionIds: z
    .intersection(
      UnprocessedQueryExecutionIdListSchema,
      z.any().meta({ description: 'Information about the query executions that failed to run.' }),
    )
    .exactOptional(),
})

export type BatchGetQueryExecutionOutput = z.infer<typeof BatchGetQueryExecutionOutputSchema>

export const QueryExecutionIdListSchema = z.array(QueryExecutionIdSchema).min(1).max(50)

export type QueryExecutionIdList = z.infer<typeof QueryExecutionIdListSchema>

export const BatchGetQueryExecutionInputSchema = z
  .object({
    QueryExecutionIds: z.intersection(
      QueryExecutionIdListSchema,
      z.any().meta({ description: 'An array of query execution IDs.' }),
    ),
  })
  .meta({ description: 'Contains an array of query execution IDs.' })

export type BatchGetQueryExecutionInput = z.infer<typeof BatchGetQueryExecutionInputSchema>

export const CancelCapacityReservationOutputSchema = z.object({})

export type CancelCapacityReservationOutput = z.infer<typeof CancelCapacityReservationOutputSchema>

export const CapacityReservationNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9._-]+/)
  .min(1)
  .max(128)

export type CapacityReservationName = z.infer<typeof CapacityReservationNameSchema>

export const CancelCapacityReservationInputSchema = z.object({
  Name: z.intersection(
    CapacityReservationNameSchema,
    z.any().meta({ description: 'The name of the capacity reservation to cancel.' }),
  ),
})

export type CancelCapacityReservationInput = z.infer<typeof CancelCapacityReservationInputSchema>

export const CreateCapacityReservationOutputSchema = z.object({})

export type CreateCapacityReservationOutput = z.infer<typeof CreateCapacityReservationOutputSchema>

export const TargetDpusIntegerSchema = z.int().min(24)

export type TargetDpusInteger = z.infer<typeof TargetDpusIntegerSchema>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(0).max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z
      .intersection(
        TagKeySchema,
        z
          .any()
          .meta({
            description:
              'A tag key. The tag key length is from 1 to 128 Unicode characters in UTF-8. You can use letters and numbers representable in UTF-8, and the following characters: + - = . _ : / @. Tag keys are case-sensitive and must be unique per resource. ',
          }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        TagValueSchema,
        z
          .any()
          .meta({
            description:
              'A tag value. The tag value length is from 0 to 256 Unicode characters in UTF-8. You can use letters and numbers representable in UTF-8, and the following characters: + - = . _ : / @. Tag values are case-sensitive. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A label that you assign to a resource. Athena resources include workgroups, data catalogs, and capacity reservations. Each tag consists of a key and an optional value, both of which you define. For example, you can use tags to categorize Athena resources by purpose, owner, or environment. Use a consistent set of tag keys to make it easier to search and filter the resources in your account. For best practices, see <a href="https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html">Tagging Best Practices</a>. Tag keys can be from 1 to 128 UTF-8 Unicode characters, and tag values can be from 0 to 256 UTF-8 Unicode characters. Tags can use letters and numbers representable in UTF-8, and the following characters: + - = . _ : / @. Tag keys and values are case-sensitive. Tag keys must be unique per resource. If you specify more than one tag, separate them by commas. ',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema)

export type TagList = z.infer<typeof TagListSchema>

export const CreateCapacityReservationInputSchema = z.object({
  TargetDpus: z.intersection(
    TargetDpusIntegerSchema,
    z.any().meta({ description: 'The number of requested data processing units.' }),
  ),
  Name: z.intersection(
    CapacityReservationNameSchema,
    z.any().meta({ description: 'The name of the capacity reservation to create.' }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags for the capacity reservation.' }),
    )
    .exactOptional(),
})

export type CreateCapacityReservationInput = z.infer<typeof CreateCapacityReservationInputSchema>

export const CreateDataCatalogOutputSchema = z.object({})

export type CreateDataCatalogOutput = z.infer<typeof CreateDataCatalogOutputSchema>

export const DataCatalogTypeSchema = z.enum(['LAMBDA', 'GLUE', 'HIVE'])

export type DataCatalogType = z.infer<typeof DataCatalogTypeSchema>

export const ParametersMapValueSchema = z.string().max(51200)

export type ParametersMapValue = z.infer<typeof ParametersMapValueSchema>

export const ParametersMapSchema = z.record(z.string(), ParametersMapValueSchema)

export type ParametersMap = z.infer<typeof ParametersMapSchema>

export const CreateDataCatalogInputSchema = z.object({
  Name: z.intersection(
    CatalogNameStringSchema,
    z
      .any()
      .meta({
        description:
          'The name of the data catalog to create. The catalog name must be unique for the Amazon Web Services account and can use a maximum of 127 alphanumeric, underscore, at sign, or hyphen characters. The remainder of the length constraint of 256 is reserved for use by Athena.',
      }),
  ),
  Type: z.intersection(
    DataCatalogTypeSchema,
    z
      .any()
      .meta({
        description:
          'The type of data catalog to create: <code>LAMBDA</code> for a federated catalog, <code>HIVE</code> for an external hive metastore, or <code>GLUE</code> for an Glue Data Catalog.',
      }),
  ),
  Description: z
    .intersection(
      DescriptionStringSchema,
      z.any().meta({ description: 'A description of the data catalog to be created.' }),
    )
    .exactOptional(),
  Parameters: z
    .intersection(
      ParametersMapSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the Lambda function or functions to use for creating the data catalog. This is a mapping whose values depend on the catalog type. </p> <ul> <li> <p>For the <code>HIVE</code> data catalog type, use the following syntax. The <code>metadata-function</code> parameter is required. <code>The sdk-version</code> parameter is optional and defaults to the currently supported version.</p> <p> <code>metadata-function=<i>lambda_arn</i>, sdk-version=<i>version_number</i> </code> </p> </li> <li> <p>For the <code>LAMBDA</code> data catalog type, use one of the following sets of required parameters, but not both.</p> <ul> <li> <p>If you have one Lambda function that processes metadata and another for reading the actual data, use the following syntax. Both parameters are required.</p> <p> <code>metadata-function=<i>lambda_arn</i>, record-function=<i>lambda_arn</i> </code> </p> </li> <li> <p> If you have a composite Lambda function that processes both metadata and data, use the following syntax to specify your Lambda function.</p> <p> <code>function=<i>lambda_arn</i> </code> </p> </li> </ul> </li> <li> <p>The <code>GLUE</code> type takes a catalog ID parameter and is required. The <code> <i>catalog_id</i> </code> is the account ID of the Amazon Web Services account to which the Glue Data Catalog belongs.</p> <p> <code>catalog-id=<i>catalog_id</i> </code> </p> <ul> <li> <p>The <code>GLUE</code> data catalog type also applies to the default <code>AwsDataCatalog</code> that already exists in your account, of which you can have only one and cannot modify.</p> </li> <li> <p>Queries that specify a Glue Data Catalog other than the default <code>AwsDataCatalog</code> must be run on Athena engine version 2.</p> </li> <li> <p>In Regions where Athena engine version 2 is not available, creating new Glue data catalogs results in an <code>INVALID_INPUT</code> error.</p> </li> </ul> </li> </ul>',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description: 'A list of comma separated tags to add to the data catalog that is created.',
        }),
    )
    .exactOptional(),
})

export type CreateDataCatalogInput = z.infer<typeof CreateDataCatalogInputSchema>

export const CreateNamedQueryOutputSchema = z.object({
  NamedQueryId: z
    .intersection(NamedQueryIdSchema, z.any().meta({ description: 'The unique ID of the query.' }))
    .exactOptional(),
})

export type CreateNamedQueryOutput = z.infer<typeof CreateNamedQueryOutputSchema>

export const IdempotencyTokenSchema = z.string().min(32).max(128)

export type IdempotencyToken = z.infer<typeof IdempotencyTokenSchema>

export const CreateNamedQueryInputSchema = z.object({
  Name: z.intersection(NameStringSchema, z.any().meta({ description: 'The query name.' })),
  Description: z
    .intersection(DescriptionStringSchema, z.any().meta({ description: 'The query description.' }))
    .exactOptional(),
  Database: z.intersection(
    DatabaseStringSchema,
    z.any().meta({ description: 'The database to which the query belongs.' }),
  ),
  QueryString: z.intersection(
    QueryStringSchema,
    z.any().meta({ description: 'The contents of the query with all query statements.' }),
  ),
  ClientRequestToken: z
    .intersection(
      IdempotencyTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>A unique case-sensitive string used to ensure the request to create the query is idempotent (executes only once). If another <code>CreateNamedQuery</code> request is received, the same response is returned and another query is not created. If a parameter has changed, for example, the <code>QueryString</code>, an error is returned.</p> <important> <p>This token is listed as not required because Amazon Web Services SDKs (for example the Amazon Web Services SDK for Java) auto-generate the token for users. If you are not using the Amazon Web Services SDK or the Amazon Web Services CLI, you must provide this token or the action will fail.</p> </important>',
        }),
    )
    .exactOptional(),
  WorkGroup: z
    .intersection(
      WorkGroupNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the workgroup in which the named query is being created.',
        }),
    )
    .exactOptional(),
})

export type CreateNamedQueryInput = z.infer<typeof CreateNamedQueryInputSchema>

export const NotebookIdSchema = z
  .string()
  .regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/)
  .min(1)
  .max(36)

export type NotebookId = z.infer<typeof NotebookIdSchema>

export const CreateNotebookOutputSchema = z.object({
  NotebookId: z
    .intersection(
      NotebookIdSchema,
      z.any().meta({ description: 'A unique identifier for the notebook.' }),
    )
    .exactOptional(),
})

export type CreateNotebookOutput = z.infer<typeof CreateNotebookOutputSchema>

export const NotebookNameSchema = z.string().min(1).max(255)

export type NotebookName = z.infer<typeof NotebookNameSchema>

export const ClientRequestTokenSchema = z
  .string()
  .regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/)
  .min(1)
  .max(36)

export type ClientRequestToken = z.infer<typeof ClientRequestTokenSchema>

export const CreateNotebookInputSchema = z.object({
  WorkGroup: z.intersection(
    WorkGroupNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the Spark enabled workgroup in which the notebook will be created.',
      }),
  ),
  Name: z.intersection(
    NotebookNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the <code>ipynb</code> file to be created in the Spark workgroup, without the <code>.ipynb</code> extension.',
      }),
  ),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>A unique case-sensitive string used to ensure the request to create the notebook is idempotent (executes only once).</p> <important> <p>This token is listed as not required because Amazon Web Services SDKs (for example the Amazon Web Services SDK for Java) auto-generate the token for you. If you are not using the Amazon Web Services SDK or the Amazon Web Services CLI, you must provide this token or the action will fail.</p> </important>',
        }),
    )
    .exactOptional(),
})

export type CreateNotebookInput = z.infer<typeof CreateNotebookInputSchema>

export const TooManyRequestsExceptionSchema = z.any()

export type TooManyRequestsException = z.infer<typeof TooManyRequestsExceptionSchema>

export const CreatePreparedStatementOutputSchema = z.object({})

export type CreatePreparedStatementOutput = z.infer<typeof CreatePreparedStatementOutputSchema>

export const CreatePreparedStatementInputSchema = z.object({
  StatementName: z.intersection(
    StatementNameSchema,
    z.any().meta({ description: 'The name of the prepared statement.' }),
  ),
  WorkGroup: z.intersection(
    WorkGroupNameSchema,
    z
      .any()
      .meta({ description: 'The name of the workgroup to which the prepared statement belongs.' }),
  ),
  QueryStatement: z.intersection(
    QueryStringSchema,
    z.any().meta({ description: 'The query string for the prepared statement.' }),
  ),
  Description: z
    .intersection(
      DescriptionStringSchema,
      z.any().meta({ description: 'The description of the prepared statement.' }),
    )
    .exactOptional(),
})

export type CreatePreparedStatementInput = z.infer<typeof CreatePreparedStatementInputSchema>

export const AuthTokenSchema = z.string().max(2048)

export type AuthToken = z.infer<typeof AuthTokenSchema>

export const CreatePresignedNotebookUrlResponseSchema = z.object({
  NotebookUrl: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The URL of the notebook. The URL includes the authentication token and notebook file name and points directly to the opened notebook.',
      }),
  ),
  AuthToken: z.intersection(
    AuthTokenSchema,
    z.any().meta({ description: 'The authentication token for the notebook.' }),
  ),
  AuthTokenExpirationTime: z.intersection(
    LongSchema,
    z.any().meta({ description: 'The UTC epoch time when the authentication token expires.' }),
  ),
})

export type CreatePresignedNotebookUrlResponse = z.infer<
  typeof CreatePresignedNotebookUrlResponseSchema
>

export const SessionIdSchema = z.string().min(1).max(256)

export type SessionId = z.infer<typeof SessionIdSchema>

export const CreatePresignedNotebookUrlRequestSchema = z.object({
  SessionId: z.intersection(SessionIdSchema, z.any().meta({ description: 'The session ID.' })),
})

export type CreatePresignedNotebookUrlRequest = z.infer<
  typeof CreatePresignedNotebookUrlRequestSchema
>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const CreateWorkGroupOutputSchema = z.object({})

export type CreateWorkGroupOutput = z.infer<typeof CreateWorkGroupOutputSchema>

export const BoxedBooleanSchema = z.boolean()

export type BoxedBoolean = z.infer<typeof BoxedBooleanSchema>

export const BytesScannedCutoffValueSchema = z.int().min(10000000)

export type BytesScannedCutoffValue = z.infer<typeof BytesScannedCutoffValueSchema>

export const RoleArnSchema = z
  .string()
  .regex(/^arn:aws[a-z\-]*:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+$/)
  .min(20)
  .max(2048)

export type RoleArn = z.infer<typeof RoleArnSchema>

export const KmsKeySchema = z
  .string()
  .regex(
    /^arn:aws[a-z\-]*:kms:([a-z0-9\-]+):\d{12}:key\/?[a-zA-Z_0-9+=,.@\-_\/]+$|^arn:aws[a-z\-]*:kms:([a-z0-9\-]+):\d{12}:alias\/?[a-zA-Z_0-9+=,.@\-_\/]+$|^alias\/[a-zA-Z0-9\/_-]+$|[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/,
  )
  .min(1)
  .max(2048)

export type KmsKey = z.infer<typeof KmsKeySchema>

export const CustomerContentEncryptionConfigurationSchema = z
  .object({
    KmsKey: z.intersection(
      KmsKeySchema,
      z
        .any()
        .meta({
          description: "The KMS key that is used to encrypt the user's data stores in Athena.",
        }),
    ),
  })
  .meta({
    description:
      "Specifies the KMS key that is used to encrypt the user's data stores in Athena. This setting does not apply to Athena SQL workgroups.",
  })

export type CustomerContentEncryptionConfiguration = z.infer<
  typeof CustomerContentEncryptionConfigurationSchema
>

export const WorkGroupConfigurationSchema = z
  .object({
    ResultConfiguration: z
      .intersection(
        ResultConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration for the workgroup, which includes the location in Amazon S3 where query and calculation results are stored and the encryption option, if any, used for query and calculation results. To run the query, you must specify the query results location using one of the ways: either in the workgroup using this setting, or for individual queries (client-side), using <a>ResultConfiguration$OutputLocation</a>. If none of them is set, Athena issues an error that no output location is provided. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/querying.html">Working with query results, recent queries, and output files</a>.',
          }),
      )
      .exactOptional(),
    EnforceWorkGroupConfiguration: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              'If set to "true", the settings for the workgroup override client-side settings. If set to "false", client-side settings are used. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/workgroups-settings-override.html">Workgroup Settings Override Client-Side Settings</a>.',
          }),
      )
      .exactOptional(),
    PublishCloudWatchMetricsEnabled: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates that the Amazon CloudWatch metrics are enabled for the workgroup.',
          }),
      )
      .exactOptional(),
    BytesScannedCutoffPerQuery: z
      .intersection(
        BytesScannedCutoffValueSchema,
        z
          .any()
          .meta({
            description:
              'The upper data usage limit (cutoff) for the amount of bytes a single query in a workgroup is allowed to scan.',
          }),
      )
      .exactOptional(),
    RequesterPaysEnabled: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              'If set to <code>true</code>, allows members assigned to a workgroup to reference Amazon S3 Requester Pays buckets in queries. If set to <code>false</code>, workgroup members cannot query data from Requester Pays buckets, and queries that retrieve data from Requester Pays buckets cause an error. The default is <code>false</code>. For more information about Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/RequesterPaysBuckets.html">Requester Pays Buckets</a> in the <i>Amazon Simple Storage Service Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    EngineVersion: z
      .intersection(
        EngineVersionSchema,
        z
          .any()
          .meta({
            description:
              'The engine version that all queries running on the workgroup use. Queries on the <code>AmazonAthenaPreviewFunctionality</code> workgroup run on the preview engine regardless of this setting.',
          }),
      )
      .exactOptional(),
    AdditionalConfiguration: z
      .intersection(
        NameStringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a user defined JSON string that is passed to the notebook engine.',
          }),
      )
      .exactOptional(),
    ExecutionRole: z
      .intersection(
        RoleArnSchema,
        z.any().meta({ description: "Role used in a session for accessing the user's resources." }),
      )
      .exactOptional(),
    CustomerContentEncryptionConfiguration: z
      .intersection(
        CustomerContentEncryptionConfigurationSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the KMS key that is used to encrypt the user's data stores in Athena. This setting does not apply to Athena SQL workgroups.",
          }),
      )
      .exactOptional(),
    EnableMinimumEncryptionConfiguration: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Enforces a minimal level of encryption for the workgroup for query and calculation results that are written to Amazon S3. When enabled, workgroup users can set encryption only to the minimum level set by the administrator or higher when they submit queries.</p> <p>The <code>EnforceWorkGroupConfiguration</code> setting takes precedence over the <code>EnableMinimumEncryptionConfiguration</code> flag. This means that if <code>EnforceWorkGroupConfiguration</code> is true, the <code>EnableMinimumEncryptionConfiguration</code> flag is ignored, and the workgroup configuration for encryption is used.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration of the workgroup, which includes the location in Amazon S3 where query and calculation results are stored, the encryption option, if any, used for query and calculation results, whether the Amazon CloudWatch Metrics are enabled for the workgroup and whether workgroup settings override query settings, and the data usage limits for the amount of data scanned per query or per workgroup. The workgroup settings override is specified in <code>EnforceWorkGroupConfiguration</code> (true/false) in the <code>WorkGroupConfiguration</code>. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a>. ',
  })

export type WorkGroupConfiguration = z.infer<typeof WorkGroupConfigurationSchema>

export const WorkGroupDescriptionStringSchema = z.string().min(0).max(1024)

export type WorkGroupDescriptionString = z.infer<typeof WorkGroupDescriptionStringSchema>

export const CreateWorkGroupInputSchema = z.object({
  Name: z.intersection(WorkGroupNameSchema, z.any().meta({ description: 'The workgroup name.' })),
  Configuration: z
    .intersection(
      WorkGroupConfigurationSchema,
      z
        .any()
        .meta({
          description:
            "Contains configuration information for creating an Athena SQL workgroup or Spark enabled Athena workgroup. Athena SQL workgroup configuration includes the location in Amazon S3 where query and calculation results are stored, the encryption configuration, if any, used for encrypting query results, whether the Amazon CloudWatch Metrics are enabled for the workgroup, the limit for the amount of bytes scanned (cutoff) per query, if it is specified, and whether workgroup's settings (specified with <code>EnforceWorkGroupConfiguration</code>) in the <code>WorkGroupConfiguration</code> override client-side settings. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a>.",
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      WorkGroupDescriptionStringSchema,
      z.any().meta({ description: 'The workgroup description.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description: 'A list of comma separated tags to add to the workgroup that is created.',
        }),
    )
    .exactOptional(),
})

export type CreateWorkGroupInput = z.infer<typeof CreateWorkGroupInputSchema>

export const DeleteCapacityReservationOutputSchema = z.object({})

export type DeleteCapacityReservationOutput = z.infer<typeof DeleteCapacityReservationOutputSchema>

export const DeleteCapacityReservationInputSchema = z.object({
  Name: z.intersection(
    CapacityReservationNameSchema,
    z.any().meta({ description: 'The name of the capacity reservation to delete.' }),
  ),
})

export type DeleteCapacityReservationInput = z.infer<typeof DeleteCapacityReservationInputSchema>

export const DeleteDataCatalogOutputSchema = z.object({})

export type DeleteDataCatalogOutput = z.infer<typeof DeleteDataCatalogOutputSchema>

export const DeleteDataCatalogInputSchema = z.object({
  Name: z.intersection(
    CatalogNameStringSchema,
    z.any().meta({ description: 'The name of the data catalog to delete.' }),
  ),
})

export type DeleteDataCatalogInput = z.infer<typeof DeleteDataCatalogInputSchema>

export const DeleteNamedQueryOutputSchema = z.object({})

export type DeleteNamedQueryOutput = z.infer<typeof DeleteNamedQueryOutputSchema>

export const DeleteNamedQueryInputSchema = z.object({
  NamedQueryId: z.intersection(
    NamedQueryIdSchema,
    z.any().meta({ description: 'The unique ID of the query to delete.' }),
  ),
})

export type DeleteNamedQueryInput = z.infer<typeof DeleteNamedQueryInputSchema>

export const DeleteNotebookOutputSchema = z.object({})

export type DeleteNotebookOutput = z.infer<typeof DeleteNotebookOutputSchema>

export const DeleteNotebookInputSchema = z.object({
  NotebookId: z.intersection(
    NotebookIdSchema,
    z.any().meta({ description: 'The ID of the notebook to delete.' }),
  ),
})

export type DeleteNotebookInput = z.infer<typeof DeleteNotebookInputSchema>

export const DeletePreparedStatementOutputSchema = z.object({})

export type DeletePreparedStatementOutput = z.infer<typeof DeletePreparedStatementOutputSchema>

export const DeletePreparedStatementInputSchema = z.object({
  StatementName: z.intersection(
    StatementNameSchema,
    z.any().meta({ description: 'The name of the prepared statement to delete.' }),
  ),
  WorkGroup: z.intersection(
    WorkGroupNameSchema,
    z.any().meta({ description: 'The workgroup to which the statement to be deleted belongs.' }),
  ),
})

export type DeletePreparedStatementInput = z.infer<typeof DeletePreparedStatementInputSchema>

export const DeleteWorkGroupOutputSchema = z.object({})

export type DeleteWorkGroupOutput = z.infer<typeof DeleteWorkGroupOutputSchema>

export const DeleteWorkGroupInputSchema = z.object({
  WorkGroup: z.intersection(
    WorkGroupNameSchema,
    z.any().meta({ description: 'The unique name of the workgroup to delete.' }),
  ),
  RecursiveDeleteOption: z
    .intersection(
      BoxedBooleanSchema,
      z
        .any()
        .meta({
          description:
            'The option to delete the workgroup and its contents even if the workgroup contains any named queries, query executions, or notebooks.',
        }),
    )
    .exactOptional(),
})

export type DeleteWorkGroupInput = z.infer<typeof DeleteWorkGroupInputSchema>

export const NotebookTypeSchema = z.literal('IPYNB')

export type NotebookType = z.infer<typeof NotebookTypeSchema>

export const NotebookMetadataSchema = z
  .object({
    NotebookId: z
      .intersection(NotebookIdSchema, z.any().meta({ description: 'The notebook ID.' }))
      .exactOptional(),
    Name: z
      .intersection(NotebookNameSchema, z.any().meta({ description: 'The name of the notebook.' }))
      .exactOptional(),
    WorkGroup: z
      .intersection(
        WorkGroupNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the Spark enabled workgroup to which the notebook belongs.',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The time when the notebook was created.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        NotebookTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of notebook. Currently, the only valid type is <code>IPYNB</code>.',
          }),
      )
      .exactOptional(),
    LastModifiedTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The time when the notebook was last modified.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains metadata for notebook, including the notebook name, ID, workgroup, and time created.',
  })

export type NotebookMetadata = z.infer<typeof NotebookMetadataSchema>

export const PayloadSchema = z.string().min(1).max(10485760)

export type Payload = z.infer<typeof PayloadSchema>

export const ExportNotebookOutputSchema = z.object({
  NotebookMetadata: z
    .intersection(
      NotebookMetadataSchema,
      z
        .any()
        .meta({
          description:
            'The notebook metadata, including notebook ID, notebook name, and workgroup name.',
        }),
    )
    .exactOptional(),
  Payload: z
    .intersection(
      PayloadSchema,
      z.any().meta({ description: 'The content of the exported notebook.' }),
    )
    .exactOptional(),
})

export type ExportNotebookOutput = z.infer<typeof ExportNotebookOutputSchema>

export const ExportNotebookInputSchema = z.object({
  NotebookId: z.intersection(
    NotebookIdSchema,
    z.any().meta({ description: 'The ID of the notebook to export.' }),
  ),
})

export type ExportNotebookInput = z.infer<typeof ExportNotebookInputSchema>

export const CalculationExecutionIdSchema = z.string().min(1).max(36)

export type CalculationExecutionId = z.infer<typeof CalculationExecutionIdSchema>

export const S3UriSchema = z
  .string()
  .regex(/^(https|s3|S3):\/\/([^\/]+)\/?(.*)$/)
  .max(1024)

export type S3Uri = z.infer<typeof S3UriSchema>

export const CalculationExecutionStateSchema = z.enum([
  'CREATING',
  'CREATED',
  'QUEUED',
  'RUNNING',
  'CANCELING',
  'CANCELED',
  'COMPLETED',
  'FAILED',
])

export type CalculationExecutionState = z.infer<typeof CalculationExecutionStateSchema>

export const CalculationStatusSchema = z
  .object({
    SubmissionDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({ description: 'The date and time the calculation was submitted for processing.' }),
      )
      .exactOptional(),
    CompletionDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time the calculation completed processing.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        CalculationExecutionStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state of the calculation execution. A description of each state follows.</p> <p> <code>CREATING</code> - The calculation is in the process of being created.</p> <p> <code>CREATED</code> - The calculation has been created and is ready to run.</p> <p> <code>QUEUED</code> - The calculation has been queued for processing.</p> <p> <code>RUNNING</code> - The calculation is running.</p> <p> <code>CANCELING</code> - A request to cancel the calculation has been received and the system is working to stop it.</p> <p> <code>CANCELED</code> - The calculation is no longer running as the result of a cancel request.</p> <p> <code>COMPLETED</code> - The calculation has completed without error.</p> <p> <code>FAILED</code> - The calculation failed and is no longer running.</p>',
          }),
      )
      .exactOptional(),
    StateChangeReason: z
      .intersection(
        DescriptionStringSchema,
        z
          .any()
          .meta({
            description:
              'The reason for the calculation state change (for example, the calculation was canceled because the session was terminated).',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the status of a notebook calculation.' })

export type CalculationStatus = z.infer<typeof CalculationStatusSchema>

export const CalculationStatisticsSchema = z
  .object({
    DpuExecutionInMillis: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The data processing unit execution time in milliseconds for the calculation.',
          }),
      )
      .exactOptional(),
    Progress: z
      .intersection(
        DescriptionStringSchema,
        z.any().meta({ description: 'The progress of the calculation.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains statistics for a notebook calculation.' })

export type CalculationStatistics = z.infer<typeof CalculationStatisticsSchema>

export const CalculationResultTypeSchema = z
  .string()
  .regex(/\w+\/[-+.\w]+/)
  .min(1)
  .max(256)

export type CalculationResultType = z.infer<typeof CalculationResultTypeSchema>

export const CalculationResultSchema = z
  .object({
    StdOutS3Uri: z
      .intersection(
        S3UriSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon S3 location of the <code>stdout</code> file for the calculation.',
          }),
      )
      .exactOptional(),
    StdErrorS3Uri: z
      .intersection(
        S3UriSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon S3 location of the <code>stderr</code> error messages file for the calculation.',
          }),
      )
      .exactOptional(),
    ResultS3Uri: z
      .intersection(
        S3UriSchema,
        z
          .any()
          .meta({
            description: 'The Amazon S3 location of the folder for the calculation results.',
          }),
      )
      .exactOptional(),
    ResultType: z
      .intersection(
        CalculationResultTypeSchema,
        z.any().meta({ description: 'The data format of the calculation result.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about an application-specific calculation result.' })

export type CalculationResult = z.infer<typeof CalculationResultSchema>

export const GetCalculationExecutionResponseSchema = z.object({
  CalculationExecutionId: z
    .intersection(
      CalculationExecutionIdSchema,
      z.any().meta({ description: 'The calculation execution UUID.' }),
    )
    .exactOptional(),
  SessionId: z
    .intersection(
      SessionIdSchema,
      z.any().meta({ description: 'The session ID that the calculation ran in.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionStringSchema,
      z.any().meta({ description: 'The description of the calculation execution.' }),
    )
    .exactOptional(),
  WorkingDirectory: z
    .intersection(
      S3UriSchema,
      z
        .any()
        .meta({ description: 'The Amazon S3 location in which calculation results are stored.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      CalculationStatusSchema,
      z.any().meta({ description: 'Contains information about the status of the calculation.' }),
    )
    .exactOptional(),
  Statistics: z
    .intersection(
      CalculationStatisticsSchema,
      z
        .any()
        .meta({
          description:
            'Contains information about the data processing unit (DPU) execution time and progress. This field is populated only when statistics are available.',
        }),
    )
    .exactOptional(),
  Result: z
    .intersection(
      CalculationResultSchema,
      z
        .any()
        .meta({
          description:
            'Contains result information. This field is populated only if the calculation is completed.',
        }),
    )
    .exactOptional(),
})

export type GetCalculationExecutionResponse = z.infer<typeof GetCalculationExecutionResponseSchema>

export const GetCalculationExecutionRequestSchema = z.object({
  CalculationExecutionId: z.intersection(
    CalculationExecutionIdSchema,
    z.any().meta({ description: 'The calculation execution UUID.' }),
  ),
})

export type GetCalculationExecutionRequest = z.infer<typeof GetCalculationExecutionRequestSchema>

export const CodeBlockSchema = z.string().max(68000)

export type CodeBlock = z.infer<typeof CodeBlockSchema>

export const GetCalculationExecutionCodeResponseSchema = z.object({
  CodeBlock: z
    .intersection(
      CodeBlockSchema,
      z.any().meta({ description: 'The unencrypted code that was executed for the calculation.' }),
    )
    .exactOptional(),
})

export type GetCalculationExecutionCodeResponse = z.infer<
  typeof GetCalculationExecutionCodeResponseSchema
>

export const GetCalculationExecutionCodeRequestSchema = z.object({
  CalculationExecutionId: z.intersection(
    CalculationExecutionIdSchema,
    z.any().meta({ description: 'The calculation execution UUID.' }),
  ),
})

export type GetCalculationExecutionCodeRequest = z.infer<
  typeof GetCalculationExecutionCodeRequestSchema
>

export const GetCalculationExecutionStatusResponseSchema = z.object({
  Status: z
    .intersection(
      CalculationStatusSchema,
      z.any().meta({ description: 'Contains information about the calculation execution status.' }),
    )
    .exactOptional(),
  Statistics: z
    .intersection(
      CalculationStatisticsSchema,
      z
        .any()
        .meta({ description: 'Contains information about the DPU execution time and progress.' }),
    )
    .exactOptional(),
})

export type GetCalculationExecutionStatusResponse = z.infer<
  typeof GetCalculationExecutionStatusResponseSchema
>

export const GetCalculationExecutionStatusRequestSchema = z.object({
  CalculationExecutionId: z.intersection(
    CalculationExecutionIdSchema,
    z.any().meta({ description: 'The calculation execution UUID.' }),
  ),
})

export type GetCalculationExecutionStatusRequest = z.infer<
  typeof GetCalculationExecutionStatusRequestSchema
>

export const WorkGroupNamesListSchema = z.array(WorkGroupNameSchema)

export type WorkGroupNamesList = z.infer<typeof WorkGroupNamesListSchema>

export const CapacityAssignmentSchema = z
  .object({
    WorkGroupNames: z
      .intersection(
        WorkGroupNamesListSchema,
        z.any().meta({ description: 'The list of workgroup names for the capacity assignment.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A mapping between one or more workgroups and a capacity reservation.' })

export type CapacityAssignment = z.infer<typeof CapacityAssignmentSchema>

export const CapacityAssignmentsListSchema = z.array(CapacityAssignmentSchema)

export type CapacityAssignmentsList = z.infer<typeof CapacityAssignmentsListSchema>

export const CapacityAssignmentConfigurationSchema = z
  .object({
    CapacityReservationName: z
      .intersection(
        CapacityReservationNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the reservation that the capacity assignment configuration is for.',
          }),
      )
      .exactOptional(),
    CapacityAssignments: z
      .intersection(
        CapacityAssignmentsListSchema,
        z
          .any()
          .meta({
            description:
              'The list of assignments that make up the capacity assignment configuration.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Assigns Athena workgroups (and hence their queries) to capacity reservations. A capacity reservation can have only one capacity assignment configuration, but the capacity assignment configuration can be made up of multiple individual assignments. Each assignment specifies how Athena queries can consume capacity from the capacity reservation that their workgroup is mapped to.',
  })

export type CapacityAssignmentConfiguration = z.infer<typeof CapacityAssignmentConfigurationSchema>

export const GetCapacityAssignmentConfigurationOutputSchema = z.object({
  CapacityAssignmentConfiguration: z.intersection(
    CapacityAssignmentConfigurationSchema,
    z
      .any()
      .meta({
        description:
          'The requested capacity assignment configuration for the specified capacity reservation.',
      }),
  ),
})

export type GetCapacityAssignmentConfigurationOutput = z.infer<
  typeof GetCapacityAssignmentConfigurationOutputSchema
>

export const GetCapacityAssignmentConfigurationInputSchema = z.object({
  CapacityReservationName: z.intersection(
    CapacityReservationNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the capacity reservation to retrieve the capacity assignment configuration for.',
      }),
  ),
})

export type GetCapacityAssignmentConfigurationInput = z.infer<
  typeof GetCapacityAssignmentConfigurationInputSchema
>

export const CapacityReservationStatusSchema = z.enum([
  'PENDING',
  'ACTIVE',
  'CANCELLING',
  'CANCELLED',
  'FAILED',
  'UPDATE_PENDING',
])

export type CapacityReservationStatus = z.infer<typeof CapacityReservationStatusSchema>

export const AllocatedDpusIntegerSchema = z.int().min(0)

export type AllocatedDpusInteger = z.infer<typeof AllocatedDpusIntegerSchema>

export const CapacityAllocationStatusSchema = z.enum(['PENDING', 'SUCCEEDED', 'FAILED'])

export type CapacityAllocationStatus = z.infer<typeof CapacityAllocationStatusSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const CapacityAllocationSchema = z
  .object({
    Status: z.intersection(
      CapacityAllocationStatusSchema,
      z.any().meta({ description: 'The status of the capacity allocation.' }),
    ),
    StatusMessage: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The status message of the capacity allocation.' }),
      )
      .exactOptional(),
    RequestTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the capacity allocation was requested.' }),
    ),
    RequestCompletionTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The time when the capacity allocation request was completed.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the submission time of a single allocation request for a capacity reservation and the most recent status of the attempted allocation.',
  })

export type CapacityAllocation = z.infer<typeof CapacityAllocationSchema>

export const CapacityReservationSchema = z
  .object({
    Name: z.intersection(
      CapacityReservationNameSchema,
      z.any().meta({ description: 'The name of the capacity reservation.' }),
    ),
    Status: z.intersection(
      CapacityReservationStatusSchema,
      z.any().meta({ description: 'The status of the capacity reservation.' }),
    ),
    TargetDpus: z.intersection(
      TargetDpusIntegerSchema,
      z.any().meta({ description: 'The number of data processing units requested.' }),
    ),
    AllocatedDpus: z.intersection(
      AllocatedDpusIntegerSchema,
      z.any().meta({ description: 'The number of data processing units currently allocated.' }),
    ),
    LastAllocation: CapacityAllocationSchema.exactOptional(),
    LastSuccessfulAllocationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The time of the most recent capacity allocation that succeeded.' }),
      )
      .exactOptional(),
    CreationTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The time in UTC epoch millis when the capacity reservation was created.',
        }),
    ),
  })
  .meta({
    description:
      'A reservation for a specified number of data processing units (DPUs). When a reservation is initially created, it has no DPUs. Athena allocates DPUs until the allocated amount equals the requested amount.',
  })

export type CapacityReservation = z.infer<typeof CapacityReservationSchema>

export const GetCapacityReservationOutputSchema = z.object({
  CapacityReservation: z.intersection(
    CapacityReservationSchema,
    z.any().meta({ description: 'The requested capacity reservation structure.' }),
  ),
})

export type GetCapacityReservationOutput = z.infer<typeof GetCapacityReservationOutputSchema>

export const GetCapacityReservationInputSchema = z.object({
  Name: z.intersection(
    CapacityReservationNameSchema,
    z.any().meta({ description: 'The name of the capacity reservation.' }),
  ),
})

export type GetCapacityReservationInput = z.infer<typeof GetCapacityReservationInputSchema>

export const DataCatalogSchema = z
  .object({
    Name: z.intersection(
      CatalogNameStringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the data catalog. The catalog name must be unique for the Amazon Web Services account and can use a maximum of 127 alphanumeric, underscore, at sign, or hyphen characters. The remainder of the length constraint of 256 is reserved for use by Athena.',
        }),
    ),
    Description: z
      .intersection(
        DescriptionStringSchema,
        z.any().meta({ description: 'An optional description of the data catalog.' }),
      )
      .exactOptional(),
    Type: z.intersection(
      DataCatalogTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of data catalog to create: <code>LAMBDA</code> for a federated catalog, <code>HIVE</code> for an external hive metastore, or <code>GLUE</code> for an Glue Data Catalog.',
        }),
    ),
    Parameters: z
      .intersection(
        ParametersMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the Lambda function or functions to use for the data catalog. This is a mapping whose values depend on the catalog type. </p> <ul> <li> <p>For the <code>HIVE</code> data catalog type, use the following syntax. The <code>metadata-function</code> parameter is required. <code>The sdk-version</code> parameter is optional and defaults to the currently supported version.</p> <p> <code>metadata-function=<i>lambda_arn</i>, sdk-version=<i>version_number</i> </code> </p> </li> <li> <p>For the <code>LAMBDA</code> data catalog type, use one of the following sets of required parameters, but not both.</p> <ul> <li> <p>If you have one Lambda function that processes metadata and another for reading the actual data, use the following syntax. Both parameters are required.</p> <p> <code>metadata-function=<i>lambda_arn</i>, record-function=<i>lambda_arn</i> </code> </p> </li> <li> <p> If you have a composite Lambda function that processes both metadata and data, use the following syntax to specify your Lambda function.</p> <p> <code>function=<i>lambda_arn</i> </code> </p> </li> </ul> </li> <li> <p>The <code>GLUE</code> type takes a catalog ID parameter and is required. The <code> <i>catalog_id</i> </code> is the account ID of the Amazon Web Services account to which the Glue catalog belongs.</p> <p> <code>catalog-id=<i>catalog_id</i> </code> </p> <ul> <li> <p>The <code>GLUE</code> data catalog type also applies to the default <code>AwsDataCatalog</code> that already exists in your account, of which you can have only one and cannot modify.</p> </li> <li> <p>Queries that specify a Glue Data Catalog other than the default <code>AwsDataCatalog</code> must be run on Athena engine version 2.</p> </li> </ul> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains information about a data catalog in an Amazon Web Services account.</p> <note> <p>In the Athena console, data catalogs are listed as "data sources" on the <b>Data sources</b> page under the <b>Data source name</b> column.</p> </note>',
  })

export type DataCatalog = z.infer<typeof DataCatalogSchema>

export const GetDataCatalogOutputSchema = z.object({
  DataCatalog: z
    .intersection(DataCatalogSchema, z.any().meta({ description: 'The data catalog returned.' }))
    .exactOptional(),
})

export type GetDataCatalogOutput = z.infer<typeof GetDataCatalogOutputSchema>

export const GetDataCatalogInputSchema = z.object({
  Name: z.intersection(
    CatalogNameStringSchema,
    z.any().meta({ description: 'The name of the data catalog to return.' }),
  ),
})

export type GetDataCatalogInput = z.infer<typeof GetDataCatalogInputSchema>

export const DatabaseSchema = z
  .object({
    Name: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'The name of the database.' }),
    ),
    Description: z
      .intersection(
        DescriptionStringSchema,
        z.any().meta({ description: 'An optional description of the database.' }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        ParametersMapSchema,
        z.any().meta({ description: 'A set of custom key/value pairs.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains metadata information for a database in a data catalog.' })

export type Database = z.infer<typeof DatabaseSchema>

export const GetDatabaseOutputSchema = z.object({
  Database: z
    .intersection(DatabaseSchema, z.any().meta({ description: 'The database returned.' }))
    .exactOptional(),
})

export type GetDatabaseOutput = z.infer<typeof GetDatabaseOutputSchema>

export const GetDatabaseInputSchema = z.object({
  CatalogName: z.intersection(
    CatalogNameStringSchema,
    z
      .any()
      .meta({ description: 'The name of the data catalog that contains the database to return.' }),
  ),
  DatabaseName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the database to return.' }),
  ),
})

export type GetDatabaseInput = z.infer<typeof GetDatabaseInputSchema>

export const MetadataExceptionSchema = z.any()

export type MetadataException = z.infer<typeof MetadataExceptionSchema>

export const GetNamedQueryOutputSchema = z.object({
  NamedQuery: z
    .intersection(NamedQuerySchema, z.any().meta({ description: 'Information about the query.' }))
    .exactOptional(),
})

export type GetNamedQueryOutput = z.infer<typeof GetNamedQueryOutputSchema>

export const GetNamedQueryInputSchema = z.object({
  NamedQueryId: z.intersection(
    NamedQueryIdSchema,
    z
      .any()
      .meta({
        description: 'The unique ID of the query. Use <a>ListNamedQueries</a> to get query IDs.',
      }),
  ),
})

export type GetNamedQueryInput = z.infer<typeof GetNamedQueryInputSchema>

export const GetNotebookMetadataOutputSchema = z.object({
  NotebookMetadata: z
    .intersection(
      NotebookMetadataSchema,
      z.any().meta({ description: 'The metadata that is returned for the specified notebook ID.' }),
    )
    .exactOptional(),
})

export type GetNotebookMetadataOutput = z.infer<typeof GetNotebookMetadataOutputSchema>

export const GetNotebookMetadataInputSchema = z.object({
  NotebookId: z.intersection(
    NotebookIdSchema,
    z.any().meta({ description: 'The ID of the notebook whose metadata is to be retrieved.' }),
  ),
})

export type GetNotebookMetadataInput = z.infer<typeof GetNotebookMetadataInputSchema>

export const GetPreparedStatementOutputSchema = z.object({
  PreparedStatement: z
    .intersection(
      PreparedStatementSchema,
      z.any().meta({ description: 'The name of the prepared statement that was retrieved.' }),
    )
    .exactOptional(),
})

export type GetPreparedStatementOutput = z.infer<typeof GetPreparedStatementOutputSchema>

export const GetPreparedStatementInputSchema = z.object({
  StatementName: z.intersection(
    StatementNameSchema,
    z.any().meta({ description: 'The name of the prepared statement to retrieve.' }),
  ),
  WorkGroup: z.intersection(
    WorkGroupNameSchema,
    z.any().meta({ description: 'The workgroup to which the statement to be retrieved belongs.' }),
  ),
})

export type GetPreparedStatementInput = z.infer<typeof GetPreparedStatementInputSchema>

export const GetQueryExecutionOutputSchema = z.object({
  QueryExecution: z
    .intersection(
      QueryExecutionSchema,
      z.any().meta({ description: 'Information about the query execution.' }),
    )
    .exactOptional(),
})

export type GetQueryExecutionOutput = z.infer<typeof GetQueryExecutionOutputSchema>

export const GetQueryExecutionInputSchema = z.object({
  QueryExecutionId: z.intersection(
    QueryExecutionIdSchema,
    z.any().meta({ description: 'The unique ID of the query execution.' }),
  ),
})

export type GetQueryExecutionInput = z.infer<typeof GetQueryExecutionInputSchema>

export const DatumStringSchema = z.string()

export type DatumString = z.infer<typeof DatumStringSchema>

export const DatumSchema = z
  .object({
    VarCharValue: z
      .intersection(DatumStringSchema, z.any().meta({ description: 'The value of the datum.' }))
      .exactOptional(),
  })
  .meta({ description: 'A piece of data (a field in the table).' })

export type Datum = z.infer<typeof DatumSchema>

export const DatumListSchema = z.array(DatumSchema)

export type DatumList = z.infer<typeof DatumListSchema>

export const RowSchema = z
  .object({
    Data: z
      .intersection(
        DatumListSchema,
        z.any().meta({ description: 'The data that populates a row in a query result table.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The rows that make up a query result table.' })

export type Row = z.infer<typeof RowSchema>

export const RowListSchema = z.array(RowSchema)

export type RowList = z.infer<typeof RowListSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const ColumnNullableSchema = z.enum(['NOT_NULL', 'NULLABLE', 'UNKNOWN'])

export type ColumnNullable = z.infer<typeof ColumnNullableSchema>

export const ColumnInfoSchema = z
  .object({
    CatalogName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The catalog to which the query results belong.' }),
      )
      .exactOptional(),
    SchemaName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The schema name (database name) to which the query results belong.',
          }),
      )
      .exactOptional(),
    TableName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The table name for the query results.' }),
      )
      .exactOptional(),
    Name: z.intersection(StringSchema, z.any().meta({ description: 'The name of the column.' })),
    Label: z
      .intersection(StringSchema, z.any().meta({ description: 'A column label.' }))
      .exactOptional(),
    Type: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The data type of the column.' }),
    ),
    Precision: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'For <code>DECIMAL</code> data types, specifies the total number of digits, up to 38. For performance reasons, we recommend up to 18 digits.',
          }),
      )
      .exactOptional(),
    Scale: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'For <code>DECIMAL</code> data types, specifies the total number of digits in the fractional part of the value. Defaults to 0.',
          }),
      )
      .exactOptional(),
    Nullable: z
      .intersection(
        ColumnNullableSchema,
        z.any().meta({ description: "Indicates the column's nullable status." }),
      )
      .exactOptional(),
    CaseSensitive: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Indicates whether values in the column are case-sensitive.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the columns in a query execution result.' })

export type ColumnInfo = z.infer<typeof ColumnInfoSchema>

export const ColumnInfoListSchema = z.array(ColumnInfoSchema)

export type ColumnInfoList = z.infer<typeof ColumnInfoListSchema>

export const ResultSetMetadataSchema = z
  .object({
    ColumnInfo: z
      .intersection(
        ColumnInfoListSchema,
        z
          .any()
          .meta({
            description: 'Information about the columns returned in a query result metadata.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The metadata that describes the column structure and data types of a table of query results. To return a <code>ResultSetMetadata</code> object, use <a>GetQueryResults</a>.',
  })

export type ResultSetMetadata = z.infer<typeof ResultSetMetadataSchema>

export const ResultSetSchema = z
  .object({
    Rows: z
      .intersection(RowListSchema, z.any().meta({ description: 'The rows in the table.' }))
      .exactOptional(),
    ResultSetMetadata: z
      .intersection(
        ResultSetMetadataSchema,
        z
          .any()
          .meta({
            description:
              'The metadata that describes the column structure and data types of a table of query results.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The metadata and rows that make up a query result set. The metadata describes the column structure and data types. To return a <code>ResultSet</code> object, use <a>GetQueryResults</a>.',
  })

export type ResultSet = z.infer<typeof ResultSetSchema>

export const TokenSchema = z.string().min(1).max(1024)

export type Token = z.infer<typeof TokenSchema>

export const GetQueryResultsOutputSchema = z.object({
  UpdateCount: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'The number of rows inserted with a <code>CREATE TABLE AS SELECT</code> statement. ',
        }),
    )
    .exactOptional(),
  ResultSet: z
    .intersection(
      ResultSetSchema,
      z.any().meta({ description: 'The results of the query execution.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
    )
    .exactOptional(),
})

export type GetQueryResultsOutput = z.infer<typeof GetQueryResultsOutputSchema>

export const MaxQueryResultsSchema = z.int().min(1).max(1000)

export type MaxQueryResults = z.infer<typeof MaxQueryResultsSchema>

export const GetQueryResultsInputSchema = z.object({
  QueryExecutionId: z.intersection(
    QueryExecutionIdSchema,
    z.any().meta({ description: 'The unique ID of the query execution.' }),
  ),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxQueryResultsSchema,
      z
        .any()
        .meta({ description: 'The maximum number of results (rows) to return in this request.' }),
    )
    .exactOptional(),
})

export type GetQueryResultsInput = z.infer<typeof GetQueryResultsInputSchema>

export const QueryRuntimeStatisticsTimelineSchema = z
  .object({
    QueryQueueTimeInMillis: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The number of milliseconds that the query was in your query queue waiting for resources. Note that if transient errors occur, Athena might automatically add the query back to the queue.',
          }),
      )
      .exactOptional(),
    QueryPlanningTimeInMillis: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The number of milliseconds that Athena took to plan the query processing flow. This includes the time spent retrieving table partitions from the data source. Note that because the query engine performs the query planning, query planning time is a subset of engine processing time.',
          }),
      )
      .exactOptional(),
    EngineExecutionTimeInMillis: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The number of milliseconds that the query took to execute.' }),
      )
      .exactOptional(),
    ServiceProcessingTimeInMillis: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The number of milliseconds that Athena took to finalize and publish the query results after the query engine finished running the query.',
          }),
      )
      .exactOptional(),
    TotalExecutionTimeInMillis: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({ description: 'The number of milliseconds that Athena took to run the query.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Timeline statistics such as query queue time, planning time, execution time, service processing time, and total execution time.',
  })

export type QueryRuntimeStatisticsTimeline = z.infer<typeof QueryRuntimeStatisticsTimelineSchema>

export const QueryRuntimeStatisticsRowsSchema = z
  .object({
    InputRows: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The number of rows read to execute the query.' }),
      )
      .exactOptional(),
    InputBytes: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The number of bytes read to execute the query.' }),
      )
      .exactOptional(),
    OutputBytes: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The number of bytes returned by the query.' }),
      )
      .exactOptional(),
    OutputRows: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The number of rows returned by the query.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Statistics such as input rows and bytes read by the query, rows and bytes output by the query, and the number of rows written by the query.',
  })

export type QueryRuntimeStatisticsRows = z.infer<typeof QueryRuntimeStatisticsRowsSchema>

export const StringListSchema = z.array(StringSchema)

export type StringList = z.infer<typeof StringListSchema>

type QueryStagePlanNodeType = {
  Name?: z.infer<typeof StringSchema> & { [key: string]: unknown }
  Identifier?: z.infer<typeof StringSchema> & { [key: string]: unknown }
  Children?: z.infer<typeof QueryStagePlanNodesSchema> & { [key: string]: unknown }
  RemoteSources?: z.infer<typeof StringListSchema> & { [key: string]: unknown }
}

export const QueryStagePlanNodeSchema: z.ZodType<QueryStagePlanNodeType> = z
  .object({
    Name: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Name of the query stage plan that describes the operation this stage is performing as part of query execution.',
          }),
      )
      .exactOptional(),
    Identifier: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Information about the operation this query stage plan node is performing.',
          }),
      )
      .exactOptional(),
    Children: z
      .intersection(
        z.lazy(() => QueryStagePlanNodesSchema),
        z
          .any()
          .meta({
            description:
              'Stage plan information such as name, identifier, sub plans, and remote sources of child plan nodes/',
          }),
      )
      .exactOptional(),
    RemoteSources: z
      .intersection(StringListSchema, z.any().meta({ description: 'Source plan node IDs.' }))
      .exactOptional(),
  })
  .meta({
    description: 'Stage plan information such as name, identifier, sub plans, and remote sources.',
  })

export type QueryStagePlanNode = z.infer<typeof QueryStagePlanNodeSchema>

type QueryStagePlanNodesType = z.infer<typeof QueryStagePlanNodeSchema>[]

export const QueryStagePlanNodesSchema: z.ZodType<QueryStagePlanNodesType> = z.array(
  z.lazy(() => QueryStagePlanNodeSchema),
)

export type QueryStagePlanNodes = z.infer<typeof QueryStagePlanNodesSchema>

type QueryStageType = {
  StageId?: z.infer<typeof LongSchema> & { [key: string]: unknown }
  State?: z.infer<typeof StringSchema> & { [key: string]: unknown }
  OutputBytes?: z.infer<typeof LongSchema> & { [key: string]: unknown }
  OutputRows?: z.infer<typeof LongSchema> & { [key: string]: unknown }
  InputBytes?: z.infer<typeof LongSchema> & { [key: string]: unknown }
  InputRows?: z.infer<typeof LongSchema> & { [key: string]: unknown }
  ExecutionTime?: z.infer<typeof LongSchema> & { [key: string]: unknown }
  QueryStagePlan?: z.infer<typeof QueryStagePlanNodeSchema> & { [key: string]: unknown }
  SubStages?: z.infer<typeof QueryStagesSchema> & { [key: string]: unknown }
}

export const QueryStageSchema: z.ZodType<QueryStageType> = z
  .object({
    StageId: z
      .intersection(LongSchema, z.any().meta({ description: 'The identifier for a stage.' }))
      .exactOptional(),
    State: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'State of the stage after query execution.' }),
      )
      .exactOptional(),
    OutputBytes: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The number of bytes output from the stage after execution.' }),
      )
      .exactOptional(),
    OutputRows: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The number of rows output from the stage after execution.' }),
      )
      .exactOptional(),
    InputBytes: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The number of bytes input into the stage for execution.' }),
      )
      .exactOptional(),
    InputRows: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The number of rows input into the stage for execution.' }),
      )
      .exactOptional(),
    ExecutionTime: z
      .intersection(LongSchema, z.any().meta({ description: 'Time taken to execute this stage.' }))
      .exactOptional(),
    QueryStagePlan: z
      .intersection(
        QueryStagePlanNodeSchema,
        z
          .any()
          .meta({
            description:
              'Stage plan information such as name, identifier, sub plans, and source stages.',
          }),
      )
      .exactOptional(),
    SubStages: z
      .intersection(
        z.lazy(() => QueryStagesSchema),
        z
          .any()
          .meta({ description: 'List of sub query stages that form this stage execution plan.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Stage statistics such as input and output rows and bytes, execution time and stage state. This information also includes substages and the query stage plan.',
  })

export type QueryStage = z.infer<typeof QueryStageSchema>

type QueryStagesType = z.infer<typeof QueryStageSchema>[]

export const QueryStagesSchema: z.ZodType<QueryStagesType> = z.array(z.lazy(() => QueryStageSchema))

export type QueryStages = z.infer<typeof QueryStagesSchema>

export const QueryRuntimeStatisticsSchema = z
  .object({
    Timeline: QueryRuntimeStatisticsTimelineSchema.exactOptional(),
    Rows: QueryRuntimeStatisticsRowsSchema.exactOptional(),
    OutputStage: z
      .intersection(
        QueryStageSchema,
        z
          .any()
          .meta({
            description:
              'Stage statistics such as input and output rows and bytes, execution time, and stage state. This information also includes substages and the query stage plan.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The query execution timeline, statistics on input and output rows and bytes, and the different query stages that form the query execution plan.',
  })

export type QueryRuntimeStatistics = z.infer<typeof QueryRuntimeStatisticsSchema>

export const GetQueryRuntimeStatisticsOutputSchema = z.object({
  QueryRuntimeStatistics: z
    .intersection(
      QueryRuntimeStatisticsSchema,
      z.any().meta({ description: 'Runtime statistics about the query execution.' }),
    )
    .exactOptional(),
})

export type GetQueryRuntimeStatisticsOutput = z.infer<typeof GetQueryRuntimeStatisticsOutputSchema>

export const GetQueryRuntimeStatisticsInputSchema = z.object({
  QueryExecutionId: z.intersection(
    QueryExecutionIdSchema,
    z.any().meta({ description: 'The unique ID of the query execution.' }),
  ),
})

export type GetQueryRuntimeStatisticsInput = z.infer<typeof GetQueryRuntimeStatisticsInputSchema>

export const CoordinatorDpuSizeSchema = z.int().min(1).max(1)

export type CoordinatorDpuSize = z.infer<typeof CoordinatorDpuSizeSchema>

export const MaxConcurrentDpusSchema = z.int().min(2).max(5000)

export type MaxConcurrentDpus = z.infer<typeof MaxConcurrentDpusSchema>

export const DefaultExecutorDpuSizeSchema = z.int().min(1).max(1)

export type DefaultExecutorDpuSize = z.infer<typeof DefaultExecutorDpuSizeSchema>

export const EngineConfigurationSchema = z
  .object({
    CoordinatorDpuSize: z
      .intersection(
        CoordinatorDpuSizeSchema,
        z
          .any()
          .meta({
            description:
              'The number of DPUs to use for the coordinator. A coordinator is a special executor that orchestrates processing work and manages other executors in a notebook session. The default is 1.',
          }),
      )
      .exactOptional(),
    MaxConcurrentDpus: z.intersection(
      MaxConcurrentDpusSchema,
      z.any().meta({ description: 'The maximum number of DPUs that can run concurrently.' }),
    ),
    DefaultExecutorDpuSize: z
      .intersection(
        DefaultExecutorDpuSizeSchema,
        z
          .any()
          .meta({
            description:
              'The default number of DPUs to use for executors. An executor is the smallest unit of compute that a notebook session can request from Athena. The default is 1.',
          }),
      )
      .exactOptional(),
    AdditionalConfigs: z
      .intersection(
        ParametersMapSchema,
        z
          .any()
          .meta({
            description:
              'Contains additional notebook engine <code>MAP&lt;string, string&gt;</code> parameter mappings in the form of key-value pairs. To specify an Athena notebook that the Jupyter server will download and serve, specify a value for the <a>StartSessionRequest$NotebookVersion</a> field, and then add a key named <code>NotebookId</code> to <code>AdditionalConfigs</code> that has the value of the Athena notebook ID.',
          }),
      )
      .exactOptional(),
    SparkProperties: z
      .intersection(
        ParametersMapSchema,
        z
          .any()
          .meta({
            description:
              'Specifies custom jar files and Spark properties for use cases like cluster encryption, table formats, and general Spark tuning.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains data processing unit (DPU) configuration settings and parameter mappings for a notebook engine.',
  })

export type EngineConfiguration = z.infer<typeof EngineConfigurationSchema>

export const SessionConfigurationSchema = z
  .object({
    ExecutionRole: z
      .intersection(
        RoleArnSchema,
        z.any().meta({ description: 'The ARN of the execution role used for the session.' }),
      )
      .exactOptional(),
    WorkingDirectory: z
      .intersection(
        ResultOutputLocationSchema,
        z
          .any()
          .meta({
            description: 'The Amazon S3 location that stores information for the notebook.',
          }),
      )
      .exactOptional(),
    IdleTimeoutSeconds: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The idle timeout in seconds for the session.' }),
      )
      .exactOptional(),
    EncryptionConfiguration: EncryptionConfigurationSchema.exactOptional(),
  })
  .meta({ description: 'Contains session configuration information.' })

export type SessionConfiguration = z.infer<typeof SessionConfigurationSchema>

export const SessionStateSchema = z.enum([
  'CREATING',
  'CREATED',
  'IDLE',
  'BUSY',
  'TERMINATING',
  'TERMINATED',
  'DEGRADED',
  'FAILED',
])

export type SessionState = z.infer<typeof SessionStateSchema>

export const SessionStatusSchema = z
  .object({
    StartDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time that the session started.' }),
      )
      .exactOptional(),
    LastModifiedDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({ description: 'The most recent date and time that the session was modified.' }),
      )
      .exactOptional(),
    EndDateTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time that the session ended.' }),
      )
      .exactOptional(),
    IdleSinceDateTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'The date and time starting at which the session became idle. Can be empty if the session is not currently idle.',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        SessionStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The state of the session. A description of each state follows.</p> <p> <code>CREATING</code> - The session is being started, including acquiring resources.</p> <p> <code>CREATED</code> - The session has been started.</p> <p> <code>IDLE</code> - The session is able to accept a calculation.</p> <p> <code>BUSY</code> - The session is processing another task and is unable to accept a calculation.</p> <p> <code>TERMINATING</code> - The session is in the process of shutting down.</p> <p> <code>TERMINATED</code> - The session and its resources are no longer running.</p> <p> <code>DEGRADED</code> - The session has no healthy coordinators.</p> <p> <code>FAILED</code> - Due to a failure, the session and its resources are no longer running.</p>',
          }),
      )
      .exactOptional(),
    StateChangeReason: z
      .intersection(
        DescriptionStringSchema,
        z
          .any()
          .meta({
            description:
              'The reason for the session state change (for example, canceled because the session was terminated).',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the status of a session.' })

export type SessionStatus = z.infer<typeof SessionStatusSchema>

export const SessionStatisticsSchema = z
  .object({
    DpuExecutionInMillis: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description: 'The data processing unit execution time for a session in milliseconds.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains statistics for a session.' })

export type SessionStatistics = z.infer<typeof SessionStatisticsSchema>

export const GetSessionResponseSchema = z.object({
  SessionId: z
    .intersection(SessionIdSchema, z.any().meta({ description: 'The session ID.' }))
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionStringSchema,
      z.any().meta({ description: 'The session description.' }),
    )
    .exactOptional(),
  WorkGroup: z
    .intersection(
      WorkGroupNameSchema,
      z.any().meta({ description: 'The workgroup to which the session belongs.' }),
    )
    .exactOptional(),
  EngineVersion: z
    .intersection(
      NameStringSchema,
      z
        .any()
        .meta({
          description:
            'The engine version used by the session (for example, <code>PySpark engine version 3</code>). You can get a list of engine versions by calling <a>ListEngineVersions</a>.',
        }),
    )
    .exactOptional(),
  EngineConfiguration: z
    .intersection(
      EngineConfigurationSchema,
      z.any().meta({ description: 'Contains engine configuration information like DPU usage.' }),
    )
    .exactOptional(),
  NotebookVersion: z
    .intersection(NameStringSchema, z.any().meta({ description: 'The notebook version.' }))
    .exactOptional(),
  SessionConfiguration: z
    .intersection(
      SessionConfigurationSchema,
      z
        .any()
        .meta({
          description: 'Contains the workgroup configuration information used by the session.',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      SessionStatusSchema,
      z.any().meta({ description: 'Contains information about the status of the session.' }),
    )
    .exactOptional(),
  Statistics: z
    .intersection(
      SessionStatisticsSchema,
      z.any().meta({ description: 'Contains the DPU execution time.' }),
    )
    .exactOptional(),
})

export type GetSessionResponse = z.infer<typeof GetSessionResponseSchema>

export const GetSessionRequestSchema = z.object({
  SessionId: z.intersection(SessionIdSchema, z.any().meta({ description: 'The session ID.' })),
})

export type GetSessionRequest = z.infer<typeof GetSessionRequestSchema>

export const GetSessionStatusResponseSchema = z.object({
  SessionId: z
    .intersection(SessionIdSchema, z.any().meta({ description: 'The session ID.' }))
    .exactOptional(),
  Status: z
    .intersection(
      SessionStatusSchema,
      z.any().meta({ description: 'Contains information about the status of the session.' }),
    )
    .exactOptional(),
})

export type GetSessionStatusResponse = z.infer<typeof GetSessionStatusResponseSchema>

export const GetSessionStatusRequestSchema = z.object({
  SessionId: z.intersection(SessionIdSchema, z.any().meta({ description: 'The session ID.' })),
})

export type GetSessionStatusRequest = z.infer<typeof GetSessionStatusRequestSchema>

export const TableTypeStringSchema = z.string().max(255)

export type TableTypeString = z.infer<typeof TableTypeStringSchema>

export const TypeStringSchema = z.string().min(0).max(4096)

export type TypeString = z.infer<typeof TypeStringSchema>

export const CommentStringSchema = z.string().min(0).max(255)

export type CommentString = z.infer<typeof CommentStringSchema>

export const ColumnSchema = z
  .object({
    Name: z.intersection(
      NameStringSchema,
      z.any().meta({ description: 'The name of the column.' }),
    ),
    Type: z
      .intersection(TypeStringSchema, z.any().meta({ description: 'The data type of the column.' }))
      .exactOptional(),
    Comment: z
      .intersection(
        CommentStringSchema,
        z.any().meta({ description: 'Optional information about the column.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains metadata for a column in a table.' })

export type Column = z.infer<typeof ColumnSchema>

export const ColumnListSchema = z.array(ColumnSchema)

export type ColumnList = z.infer<typeof ColumnListSchema>

export const TableMetadataSchema = z
  .object({
    Name: z.intersection(NameStringSchema, z.any().meta({ description: 'The name of the table.' })),
    CreateTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that the table was created.' }),
      )
      .exactOptional(),
    LastAccessTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The last time the table was accessed.' }),
      )
      .exactOptional(),
    TableType: z
      .intersection(
        TableTypeStringSchema,
        z
          .any()
          .meta({
            description:
              'The type of table. In Athena, only <code>EXTERNAL_TABLE</code> is supported.',
          }),
      )
      .exactOptional(),
    Columns: z
      .intersection(
        ColumnListSchema,
        z.any().meta({ description: 'A list of the columns in the table.' }),
      )
      .exactOptional(),
    PartitionKeys: z
      .intersection(
        ColumnListSchema,
        z.any().meta({ description: 'A list of the partition keys in the table.' }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        ParametersMapSchema,
        z.any().meta({ description: 'A set of custom key/value pairs for table properties.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains metadata for a table.' })

export type TableMetadata = z.infer<typeof TableMetadataSchema>

export const GetTableMetadataOutputSchema = z.object({
  TableMetadata: z
    .intersection(
      TableMetadataSchema,
      z.any().meta({ description: 'An object that contains table metadata.' }),
    )
    .exactOptional(),
})

export type GetTableMetadataOutput = z.infer<typeof GetTableMetadataOutputSchema>

export const GetTableMetadataInputSchema = z.object({
  CatalogName: z.intersection(
    CatalogNameStringSchema,
    z
      .any()
      .meta({
        description:
          'The name of the data catalog that contains the database and table metadata to return.',
      }),
  ),
  DatabaseName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description: 'The name of the database that contains the table metadata to return.',
      }),
  ),
  TableName: z.intersection(
    NameStringSchema,
    z.any().meta({ description: 'The name of the table for which metadata is returned.' }),
  ),
})

export type GetTableMetadataInput = z.infer<typeof GetTableMetadataInputSchema>

export const WorkGroupStateSchema = z.enum(['ENABLED', 'DISABLED'])

export type WorkGroupState = z.infer<typeof WorkGroupStateSchema>

export const WorkGroupSchema = z
  .object({
    Name: z.intersection(WorkGroupNameSchema, z.any().meta({ description: 'The workgroup name.' })),
    State: z
      .intersection(
        WorkGroupStateSchema,
        z.any().meta({ description: 'The state of the workgroup: ENABLED or DISABLED.' }),
      )
      .exactOptional(),
    Configuration: z
      .intersection(
        WorkGroupConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration of the workgroup, which includes the location in Amazon S3 where query and calculation results are stored, the encryption configuration, if any, used for query and calculation results; whether the Amazon CloudWatch Metrics are enabled for the workgroup; whether workgroup settings override client-side settings; and the data usage limits for the amount of data scanned per query or per workgroup. The workgroup settings override is specified in <code>EnforceWorkGroupConfiguration</code> (true/false) in the <code>WorkGroupConfiguration</code>. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a>.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        WorkGroupDescriptionStringSchema,
        z.any().meta({ description: 'The workgroup description.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time the workgroup was created.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A workgroup, which contains a name, description, creation time, state, and other configuration, listed under <a>WorkGroup$Configuration</a>. Each workgroup enables you to isolate queries for you or your group of users from other queries in the same account, to configure the query results location and the encryption configuration (known as workgroup settings), to enable sending query metrics to Amazon CloudWatch, and to establish per-query data usage control limits for all queries in a workgroup. The workgroup settings override is specified in <code>EnforceWorkGroupConfiguration</code> (true/false) in the <code>WorkGroupConfiguration</code>. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a>.',
  })

export type WorkGroup = z.infer<typeof WorkGroupSchema>

export const GetWorkGroupOutputSchema = z.object({
  WorkGroup: z
    .intersection(
      WorkGroupSchema,
      z.any().meta({ description: 'Information about the workgroup.' }),
    )
    .exactOptional(),
})

export type GetWorkGroupOutput = z.infer<typeof GetWorkGroupOutputSchema>

export const GetWorkGroupInputSchema = z.object({
  WorkGroup: z.intersection(
    WorkGroupNameSchema,
    z.any().meta({ description: 'The name of the workgroup.' }),
  ),
})

export type GetWorkGroupInput = z.infer<typeof GetWorkGroupInputSchema>

export const ImportNotebookOutputSchema = z.object({
  NotebookId: z
    .intersection(
      NotebookIdSchema,
      z.any().meta({ description: 'The ID assigned to the imported notebook.' }),
    )
    .exactOptional(),
})

export type ImportNotebookOutput = z.infer<typeof ImportNotebookOutputSchema>

export const ImportNotebookInputSchema = z.object({
  WorkGroup: z.intersection(
    WorkGroupNameSchema,
    z
      .any()
      .meta({ description: 'The name of the Spark enabled workgroup to import the notebook to.' }),
  ),
  Name: z.intersection(
    NotebookNameSchema,
    z.any().meta({ description: 'The name of the notebook to import.' }),
  ),
  Payload: z.intersection(
    PayloadSchema,
    z.any().meta({ description: 'The notebook content to be imported.' }),
  ),
  Type: z.intersection(
    NotebookTypeSchema,
    z
      .any()
      .meta({
        description:
          'The notebook content type. Currently, the only valid type is <code>IPYNB</code>.',
      }),
  ),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>A unique case-sensitive string used to ensure the request to import the notebook is idempotent (executes only once).</p> <important> <p>This token is listed as not required because Amazon Web Services SDKs (for example the Amazon Web Services SDK for Java) auto-generate the token for you. If you are not using the Amazon Web Services SDK or the Amazon Web Services CLI, you must provide this token or the action will fail.</p> </important>',
        }),
    )
    .exactOptional(),
})

export type ImportNotebookInput = z.infer<typeof ImportNotebookInputSchema>

export const SupportedDPUSizeListSchema = z.array(IntegerSchema)

export type SupportedDPUSizeList = z.infer<typeof SupportedDPUSizeListSchema>

export const ApplicationDPUSizesSchema = z
  .object({
    ApplicationRuntimeId: z
      .intersection(
        NameStringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the supported application runtime (for example, <code>Athena notebook version 1</code>).',
          }),
      )
      .exactOptional(),
    SupportedDPUSizes: z
      .intersection(
        SupportedDPUSizeListSchema,
        z
          .any()
          .meta({
            description: 'A list of the supported DPU sizes that the application runtime supports.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the application runtime IDs and their supported DPU sizes.' })

export type ApplicationDPUSizes = z.infer<typeof ApplicationDPUSizesSchema>

export const ApplicationDPUSizesListSchema = z.array(ApplicationDPUSizesSchema)

export type ApplicationDPUSizesList = z.infer<typeof ApplicationDPUSizesListSchema>

export const ListApplicationDPUSizesOutputSchema = z.object({
  ApplicationDPUSizes: z
    .intersection(
      ApplicationDPUSizesListSchema,
      z
        .any()
        .meta({
          description: 'A list of the supported DPU sizes that the application runtime supports.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
    )
    .exactOptional(),
})

export type ListApplicationDPUSizesOutput = z.infer<typeof ListApplicationDPUSizesOutputSchema>

export const MaxApplicationDPUSizesCountSchema = z.int().min(1).max(100)

export type MaxApplicationDPUSizesCount = z.infer<typeof MaxApplicationDPUSizesCountSchema>

export const ListApplicationDPUSizesInputSchema = z.object({
  MaxResults: z
    .intersection(
      MaxApplicationDPUSizesCountSchema,
      z.any().meta({ description: 'Specifies the maximum number of results to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated.',
        }),
    )
    .exactOptional(),
})

export type ListApplicationDPUSizesInput = z.infer<typeof ListApplicationDPUSizesInputSchema>

export const SessionManagerTokenSchema = z.string().max(2048)

export type SessionManagerToken = z.infer<typeof SessionManagerTokenSchema>

export const CalculationSummarySchema = z
  .object({
    CalculationExecutionId: z
      .intersection(
        CalculationExecutionIdSchema,
        z.any().meta({ description: 'The calculation execution UUID.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionStringSchema,
        z.any().meta({ description: 'A description of the calculation.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        CalculationStatusSchema,
        z.any().meta({ description: 'Contains information about the status of the calculation.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary information for a notebook calculation.' })

export type CalculationSummary = z.infer<typeof CalculationSummarySchema>

export const CalculationsListSchema = z.array(CalculationSummarySchema).min(0).max(100)

export type CalculationsList = z.infer<typeof CalculationsListSchema>

export const ListCalculationExecutionsResponseSchema = z.object({
  NextToken: z
    .intersection(
      SessionManagerTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
    )
    .exactOptional(),
  Calculations: z
    .intersection(
      CalculationsListSchema,
      z.any().meta({ description: 'A list of <a>CalculationSummary</a> objects.' }),
    )
    .exactOptional(),
})

export type ListCalculationExecutionsResponse = z.infer<
  typeof ListCalculationExecutionsResponseSchema
>

export const MaxCalculationsCountSchema = z.int().min(1).max(100)

export type MaxCalculationsCount = z.infer<typeof MaxCalculationsCountSchema>

export const ListCalculationExecutionsRequestSchema = z.object({
  SessionId: z.intersection(SessionIdSchema, z.any().meta({ description: 'The session ID.' })),
  StateFilter: z
    .intersection(
      CalculationExecutionStateSchema,
      z
        .any()
        .meta({
          description:
            '<p>A filter for a specific calculation execution state. A description of each state follows.</p> <p> <code>CREATING</code> - The calculation is in the process of being created.</p> <p> <code>CREATED</code> - The calculation has been created and is ready to run.</p> <p> <code>QUEUED</code> - The calculation has been queued for processing.</p> <p> <code>RUNNING</code> - The calculation is running.</p> <p> <code>CANCELING</code> - A request to cancel the calculation has been received and the system is working to stop it.</p> <p> <code>CANCELED</code> - The calculation is no longer running as the result of a cancel request.</p> <p> <code>COMPLETED</code> - The calculation has completed without error.</p> <p> <code>FAILED</code> - The calculation failed and is no longer running.</p>',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxCalculationsCountSchema,
      z.any().meta({ description: 'The maximum number of calculation executions to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      SessionManagerTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
    )
    .exactOptional(),
})

export type ListCalculationExecutionsRequest = z.infer<
  typeof ListCalculationExecutionsRequestSchema
>

export const CapacityReservationsListSchema = z.array(CapacityReservationSchema)

export type CapacityReservationsList = z.infer<typeof CapacityReservationsListSchema>

export const ListCapacityReservationsOutputSchema = z.object({
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the NextToken from the response object of the previous page call.',
        }),
    )
    .exactOptional(),
  CapacityReservations: z.intersection(
    CapacityReservationsListSchema,
    z.any().meta({ description: 'The capacity reservations for the current account.' }),
  ),
})

export type ListCapacityReservationsOutput = z.infer<typeof ListCapacityReservationsOutputSchema>

export const MaxCapacityReservationsCountSchema = z.int().min(1).max(50)

export type MaxCapacityReservationsCount = z.infer<typeof MaxCapacityReservationsCountSchema>

export const ListCapacityReservationsInputSchema = z.object({
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxCapacityReservationsCountSchema,
      z.any().meta({ description: 'Specifies the maximum number of results to return.' }),
    )
    .exactOptional(),
})

export type ListCapacityReservationsInput = z.infer<typeof ListCapacityReservationsInputSchema>

export const DataCatalogSummarySchema = z
  .object({
    CatalogName: z
      .intersection(
        CatalogNameStringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the data catalog. The catalog name is unique for the Amazon Web Services account and can use a maximum of 127 alphanumeric, underscore, at sign, or hyphen characters. The remainder of the length constraint of 256 is reserved for use by Athena.',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(DataCatalogTypeSchema, z.any().meta({ description: 'The data catalog type.' }))
      .exactOptional(),
  })
  .meta({
    description: 'The summary information for the data catalog, which includes its name and type.',
  })

export type DataCatalogSummary = z.infer<typeof DataCatalogSummarySchema>

export const DataCatalogSummaryListSchema = z.array(DataCatalogSummarySchema)

export type DataCatalogSummaryList = z.infer<typeof DataCatalogSummaryListSchema>

export const ListDataCatalogsOutputSchema = z.object({
  DataCatalogsSummary: z
    .intersection(
      DataCatalogSummaryListSchema,
      z.any().meta({ description: 'A summary list of data catalogs.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the NextToken from the response object of the previous page call.',
        }),
    )
    .exactOptional(),
})

export type ListDataCatalogsOutput = z.infer<typeof ListDataCatalogsOutputSchema>

export const MaxDataCatalogsCountSchema = z.int().min(2).max(50)

export type MaxDataCatalogsCount = z.infer<typeof MaxDataCatalogsCountSchema>

export const ListDataCatalogsInputSchema = z.object({
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the NextToken from the response object of the previous page call.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxDataCatalogsCountSchema,
      z.any().meta({ description: 'Specifies the maximum number of data catalogs to return.' }),
    )
    .exactOptional(),
})

export type ListDataCatalogsInput = z.infer<typeof ListDataCatalogsInputSchema>

export const DatabaseListSchema = z.array(DatabaseSchema)

export type DatabaseList = z.infer<typeof DatabaseListSchema>

export const ListDatabasesOutputSchema = z.object({
  DatabaseList: z
    .intersection(
      DatabaseListSchema,
      z.any().meta({ description: 'A list of databases from a data catalog.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the NextToken from the response object of the previous page call.',
        }),
    )
    .exactOptional(),
})

export type ListDatabasesOutput = z.infer<typeof ListDatabasesOutputSchema>

export const MaxDatabasesCountSchema = z.int().min(1).max(50)

export type MaxDatabasesCount = z.infer<typeof MaxDatabasesCountSchema>

export const ListDatabasesInputSchema = z.object({
  CatalogName: z.intersection(
    CatalogNameStringSchema,
    z
      .any()
      .meta({ description: 'The name of the data catalog that contains the databases to return.' }),
  ),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxDatabasesCountSchema,
      z.any().meta({ description: 'Specifies the maximum number of results to return.' }),
    )
    .exactOptional(),
})

export type ListDatabasesInput = z.infer<typeof ListDatabasesInputSchema>

export const EngineVersionsListSchema = z.array(EngineVersionSchema).min(0).max(10)

export type EngineVersionsList = z.infer<typeof EngineVersionsListSchema>

export const ListEngineVersionsOutputSchema = z.object({
  EngineVersions: z
    .intersection(
      EngineVersionsListSchema,
      z.any().meta({ description: 'A list of engine versions that are available to choose from.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
    )
    .exactOptional(),
})

export type ListEngineVersionsOutput = z.infer<typeof ListEngineVersionsOutputSchema>

export const MaxEngineVersionsCountSchema = z.int().min(1).max(10)

export type MaxEngineVersionsCount = z.infer<typeof MaxEngineVersionsCountSchema>

export const ListEngineVersionsInputSchema = z.object({
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxEngineVersionsCountSchema,
      z
        .any()
        .meta({ description: 'The maximum number of engine versions to return in this request.' }),
    )
    .exactOptional(),
})

export type ListEngineVersionsInput = z.infer<typeof ListEngineVersionsInputSchema>

export const ExecutorIdSchema = z.string().regex(/.*/).max(100000)

export type ExecutorId = z.infer<typeof ExecutorIdSchema>

export const ExecutorTypeSchema = z.enum(['COORDINATOR', 'GATEWAY', 'WORKER'])

export type ExecutorType = z.infer<typeof ExecutorTypeSchema>

export const ExecutorStateSchema = z.enum([
  'CREATING',
  'CREATED',
  'REGISTERED',
  'TERMINATING',
  'TERMINATED',
  'FAILED',
])

export type ExecutorState = z.infer<typeof ExecutorStateSchema>

export const ExecutorsSummarySchema = z
  .object({
    ExecutorId: z.intersection(
      ExecutorIdSchema,
      z.any().meta({ description: 'The UUID of the executor.' }),
    ),
    ExecutorType: z
      .intersection(
        ExecutorTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of executor used for the application (<code>COORDINATOR</code>, <code>GATEWAY</code>, or <code>WORKER</code>).',
          }),
      )
      .exactOptional(),
    StartDateTime: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The date and time that the executor started.' }),
      )
      .exactOptional(),
    TerminationDateTime: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The date and time that the executor was terminated.' }),
      )
      .exactOptional(),
    ExecutorState: z
      .intersection(
        ExecutorStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The processing state of the executor. A description of each state follows.</p> <p> <code>CREATING</code> - The executor is being started, including acquiring resources.</p> <p> <code>CREATED</code> - The executor has been started.</p> <p> <code>REGISTERED</code> - The executor has been registered.</p> <p> <code>TERMINATING</code> - The executor is in the process of shutting down.</p> <p> <code>TERMINATED</code> - The executor is no longer running.</p> <p> <code>FAILED</code> - Due to a failure, the executor is no longer running.</p>',
          }),
      )
      .exactOptional(),
    ExecutorSize: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The smallest unit of compute that a session can request from Athena. Size is measured in data processing unit (DPU) values, a relative measure of processing power.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains summary information about an executor.' })

export type ExecutorsSummary = z.infer<typeof ExecutorsSummarySchema>

export const ExecutorsSummaryListSchema = z.array(ExecutorsSummarySchema)

export type ExecutorsSummaryList = z.infer<typeof ExecutorsSummaryListSchema>

export const ListExecutorsResponseSchema = z.object({
  SessionId: z.intersection(SessionIdSchema, z.any().meta({ description: 'The session ID.' })),
  NextToken: z
    .intersection(
      SessionManagerTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
    )
    .exactOptional(),
  ExecutorsSummary: z
    .intersection(
      ExecutorsSummaryListSchema,
      z.any().meta({ description: 'Contains summary information about the executor.' }),
    )
    .exactOptional(),
})

export type ListExecutorsResponse = z.infer<typeof ListExecutorsResponseSchema>

export const MaxListExecutorsCountSchema = z.int().min(1).max(100)

export type MaxListExecutorsCount = z.infer<typeof MaxListExecutorsCountSchema>

export const ListExecutorsRequestSchema = z.object({
  SessionId: z.intersection(SessionIdSchema, z.any().meta({ description: 'The session ID.' })),
  ExecutorStateFilter: z
    .intersection(
      ExecutorStateSchema,
      z
        .any()
        .meta({
          description:
            '<p>A filter for a specific executor state. A description of each state follows.</p> <p> <code>CREATING</code> - The executor is being started, including acquiring resources.</p> <p> <code>CREATED</code> - The executor has been started.</p> <p> <code>REGISTERED</code> - The executor has been registered.</p> <p> <code>TERMINATING</code> - The executor is in the process of shutting down.</p> <p> <code>TERMINATED</code> - The executor is no longer running.</p> <p> <code>FAILED</code> - Due to a failure, the executor is no longer running.</p>',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxListExecutorsCountSchema,
      z.any().meta({ description: 'The maximum number of executors to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      SessionManagerTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
    )
    .exactOptional(),
})

export type ListExecutorsRequest = z.infer<typeof ListExecutorsRequestSchema>

export const ListNamedQueriesOutputSchema = z.object({
  NamedQueryIds: z
    .intersection(
      NamedQueryIdListSchema,
      z.any().meta({ description: 'The list of unique query IDs.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
    )
    .exactOptional(),
})

export type ListNamedQueriesOutput = z.infer<typeof ListNamedQueriesOutputSchema>

export const MaxNamedQueriesCountSchema = z.int().min(0).max(50)

export type MaxNamedQueriesCount = z.infer<typeof MaxNamedQueriesCountSchema>

export const ListNamedQueriesInputSchema = z.object({
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxNamedQueriesCountSchema,
      z.any().meta({ description: 'The maximum number of queries to return in this request.' }),
    )
    .exactOptional(),
  WorkGroup: z
    .intersection(
      WorkGroupNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the workgroup from which the named queries are being returned. If a workgroup is not specified, the saved queries for the primary workgroup are returned.',
        }),
    )
    .exactOptional(),
})

export type ListNamedQueriesInput = z.infer<typeof ListNamedQueriesInputSchema>

export const NotebookMetadataArraySchema = z.array(NotebookMetadataSchema)

export type NotebookMetadataArray = z.infer<typeof NotebookMetadataArraySchema>

export const ListNotebookMetadataOutputSchema = z.object({
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
    )
    .exactOptional(),
  NotebookMetadataList: z
    .intersection(
      NotebookMetadataArraySchema,
      z.any().meta({ description: 'The list of notebook metadata for the specified workgroup.' }),
    )
    .exactOptional(),
})

export type ListNotebookMetadataOutput = z.infer<typeof ListNotebookMetadataOutputSchema>

export const FilterDefinitionSchema = z
  .object({
    Name: z
      .intersection(
        NotebookNameSchema,
        z.any().meta({ description: 'The name of the notebook to search for.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A string for searching notebook names.' })

export type FilterDefinition = z.infer<typeof FilterDefinitionSchema>

export const MaxNotebooksCountSchema = z.int().min(1).max(50)

export type MaxNotebooksCount = z.infer<typeof MaxNotebooksCountSchema>

export const ListNotebookMetadataInputSchema = z.object({
  Filters: z
    .intersection(FilterDefinitionSchema, z.any().meta({ description: 'Search filter string.' }))
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxNotebooksCountSchema,
      z.any().meta({ description: 'Specifies the maximum number of results to return.' }),
    )
    .exactOptional(),
  WorkGroup: z.intersection(
    WorkGroupNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the Spark enabled workgroup to retrieve notebook metadata for.',
      }),
  ),
})

export type ListNotebookMetadataInput = z.infer<typeof ListNotebookMetadataInputSchema>

export const NotebookSessionSummarySchema = z
  .object({
    SessionId: z
      .intersection(SessionIdSchema, z.any().meta({ description: 'The notebook session ID.' }))
      .exactOptional(),
    CreationTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The time when the notebook session was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the notebook session ID and notebook session creation time.' })

export type NotebookSessionSummary = z.infer<typeof NotebookSessionSummarySchema>

export const NotebookSessionsListSchema = z
  .array(NotebookSessionSummarySchema)
  .min(0)
  .max(10)
  .meta({ description: 'A list of notebook sessions.' })

export type NotebookSessionsList = z.infer<typeof NotebookSessionsListSchema>

export const ListNotebookSessionsResponseSchema = z.object({
  NotebookSessionsList: z.intersection(
    NotebookSessionsListSchema,
    z.any().meta({ description: 'A list of the sessions belonging to the notebook.' }),
  ),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
    )
    .exactOptional(),
})

export type ListNotebookSessionsResponse = z.infer<typeof ListNotebookSessionsResponseSchema>

export const MaxSessionsCountSchema = z.int().min(1).max(100)

export type MaxSessionsCount = z.infer<typeof MaxSessionsCountSchema>

export const ListNotebookSessionsRequestSchema = z.object({
  NotebookId: z.intersection(
    NotebookIdSchema,
    z.any().meta({ description: 'The ID of the notebook to list sessions for.' }),
  ),
  MaxResults: z
    .intersection(
      MaxSessionsCountSchema,
      z.any().meta({ description: 'The maximum number of notebook sessions to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
    )
    .exactOptional(),
})

export type ListNotebookSessionsRequest = z.infer<typeof ListNotebookSessionsRequestSchema>

export const PreparedStatementSummarySchema = z
  .object({
    StatementName: z
      .intersection(
        StatementNameSchema,
        z.any().meta({ description: 'The name of the prepared statement.' }),
      )
      .exactOptional(),
    LastModifiedTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The last modified time of the prepared statement.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The name and last modified time of the prepared statement.' })

export type PreparedStatementSummary = z.infer<typeof PreparedStatementSummarySchema>

export const PreparedStatementsListSchema = z.array(PreparedStatementSummarySchema).min(0).max(50)

export type PreparedStatementsList = z.infer<typeof PreparedStatementsListSchema>

export const ListPreparedStatementsOutputSchema = z.object({
  PreparedStatements: z
    .intersection(
      PreparedStatementsListSchema,
      z.any().meta({ description: 'The list of prepared statements for the workgroup.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
    )
    .exactOptional(),
})

export type ListPreparedStatementsOutput = z.infer<typeof ListPreparedStatementsOutputSchema>

export const MaxPreparedStatementsCountSchema = z.int().min(1).max(50)

export type MaxPreparedStatementsCount = z.infer<typeof MaxPreparedStatementsCountSchema>

export const ListPreparedStatementsInputSchema = z.object({
  WorkGroup: z.intersection(
    WorkGroupNameSchema,
    z.any().meta({ description: 'The workgroup to list the prepared statements for.' }),
  ),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxPreparedStatementsCountSchema,
      z.any().meta({ description: 'The maximum number of results to return in this request.' }),
    )
    .exactOptional(),
})

export type ListPreparedStatementsInput = z.infer<typeof ListPreparedStatementsInputSchema>

export const ListQueryExecutionsOutputSchema = z.object({
  QueryExecutionIds: z
    .intersection(
      QueryExecutionIdListSchema,
      z
        .any()
        .meta({ description: 'The unique IDs of each query execution as an array of strings.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description: 'A token to be used by the next request if this request is truncated.',
        }),
    )
    .exactOptional(),
})

export type ListQueryExecutionsOutput = z.infer<typeof ListQueryExecutionsOutputSchema>

export const MaxQueryExecutionsCountSchema = z.int().min(0).max(50)

export type MaxQueryExecutionsCount = z.infer<typeof MaxQueryExecutionsCountSchema>

export const ListQueryExecutionsInputSchema = z.object({
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxQueryExecutionsCountSchema,
      z
        .any()
        .meta({ description: 'The maximum number of query executions to return in this request.' }),
    )
    .exactOptional(),
  WorkGroup: z
    .intersection(
      WorkGroupNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the workgroup from which queries are being returned. If a workgroup is not specified, a list of available query execution IDs for the queries in the primary workgroup is returned.',
        }),
    )
    .exactOptional(),
})

export type ListQueryExecutionsInput = z.infer<typeof ListQueryExecutionsInputSchema>

export const SessionSummarySchema = z
  .object({
    SessionId: z
      .intersection(SessionIdSchema, z.any().meta({ description: 'The session ID.' }))
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionStringSchema,
        z.any().meta({ description: 'The session description.' }),
      )
      .exactOptional(),
    EngineVersion: z
      .intersection(
        EngineVersionSchema,
        z
          .any()
          .meta({
            description:
              'The engine version used by the session (for example, <code>PySpark engine version 3</code>).',
          }),
      )
      .exactOptional(),
    NotebookVersion: z
      .intersection(NameStringSchema, z.any().meta({ description: 'The notebook version.' }))
      .exactOptional(),
    Status: z
      .intersection(
        SessionStatusSchema,
        z.any().meta({ description: 'Contains information about the session status.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains summary information about a session.' })

export type SessionSummary = z.infer<typeof SessionSummarySchema>

export const SessionsListSchema = z.array(SessionSummarySchema).min(0).max(100)

export type SessionsList = z.infer<typeof SessionsListSchema>

export const ListSessionsResponseSchema = z.object({
  NextToken: z
    .intersection(
      SessionManagerTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
    )
    .exactOptional(),
  Sessions: z
    .intersection(SessionsListSchema, z.any().meta({ description: 'A list of sessions.' }))
    .exactOptional(),
})

export type ListSessionsResponse = z.infer<typeof ListSessionsResponseSchema>

export const ListSessionsRequestSchema = z.object({
  WorkGroup: z.intersection(
    WorkGroupNameSchema,
    z.any().meta({ description: 'The workgroup to which the session belongs.' }),
  ),
  StateFilter: z
    .intersection(
      SessionStateSchema,
      z
        .any()
        .meta({
          description:
            '<p>A filter for a specific session state. A description of each state follows.</p> <p> <code>CREATING</code> - The session is being started, including acquiring resources.</p> <p> <code>CREATED</code> - The session has been started.</p> <p> <code>IDLE</code> - The session is able to accept a calculation.</p> <p> <code>BUSY</code> - The session is processing another task and is unable to accept a calculation.</p> <p> <code>TERMINATING</code> - The session is in the process of shutting down.</p> <p> <code>TERMINATED</code> - The session and its resources are no longer running.</p> <p> <code>DEGRADED</code> - The session has no healthy coordinators.</p> <p> <code>FAILED</code> - Due to a failure, the session and its resources are no longer running.</p>',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxSessionsCountSchema,
      z.any().meta({ description: 'The maximum number of sessions to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      SessionManagerTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
    )
    .exactOptional(),
})

export type ListSessionsRequest = z.infer<typeof ListSessionsRequestSchema>

export const TableMetadataListSchema = z.array(TableMetadataSchema)

export type TableMetadataList = z.infer<typeof TableMetadataListSchema>

export const ListTableMetadataOutputSchema = z.object({
  TableMetadataList: z
    .intersection(
      TableMetadataListSchema,
      z.any().meta({ description: 'A list of table metadata.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the NextToken from the response object of the previous page call.',
        }),
    )
    .exactOptional(),
})

export type ListTableMetadataOutput = z.infer<typeof ListTableMetadataOutputSchema>

export const ExpressionStringSchema = z.string().min(0).max(256)

export type ExpressionString = z.infer<typeof ExpressionStringSchema>

export const MaxTableMetadataCountSchema = z.int().min(1).max(50)

export type MaxTableMetadataCount = z.infer<typeof MaxTableMetadataCountSchema>

export const ListTableMetadataInputSchema = z.object({
  CatalogName: z.intersection(
    CatalogNameStringSchema,
    z
      .any()
      .meta({
        description: 'The name of the data catalog for which table metadata should be returned.',
      }),
  ),
  DatabaseName: z.intersection(
    NameStringSchema,
    z
      .any()
      .meta({
        description: 'The name of the database for which table metadata should be returned.',
      }),
  ),
  Expression: z
    .intersection(
      ExpressionStringSchema,
      z
        .any()
        .meta({
          description:
            'A regex filter that pattern-matches table names. If no expression is supplied, metadata for all tables are listed.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the NextToken from the response object of the previous page call.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxTableMetadataCountSchema,
      z.any().meta({ description: 'Specifies the maximum number of results to return.' }),
    )
    .exactOptional(),
})

export type ListTableMetadataInput = z.infer<typeof ListTableMetadataInputSchema>

export const ListTagsForResourceOutputSchema = z.object({
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The list of tags associated with the specified resource.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description: 'A token to be used by the next request if this request is truncated.',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceOutput = z.infer<typeof ListTagsForResourceOutputSchema>

export const AmazonResourceNameSchema = z.string().min(1).max(1011)

export type AmazonResourceName = z.infer<typeof AmazonResourceNameSchema>

export const MaxTagsCountSchema = z.int().min(75)

export type MaxTagsCount = z.infer<typeof MaxTagsCountSchema>

export const ListTagsForResourceInputSchema = z.object({
  ResourceARN: z.intersection(
    AmazonResourceNameSchema,
    z.any().meta({ description: 'Lists the tags for the resource with the specified ARN.' }),
  ),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no additional results for this request, where the request lists the tags for the resource with the specified ARN.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxTagsCountSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to be returned per request that lists the tags for the resource.',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceInput = z.infer<typeof ListTagsForResourceInputSchema>

export const WorkGroupSummarySchema = z
  .object({
    Name: z
      .intersection(
        WorkGroupNameSchema,
        z.any().meta({ description: 'The name of the workgroup.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        WorkGroupStateSchema,
        z.any().meta({ description: 'The state of the workgroup.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        WorkGroupDescriptionStringSchema,
        z.any().meta({ description: 'The workgroup description.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The workgroup creation date and time.' }),
      )
      .exactOptional(),
    EngineVersion: z
      .intersection(
        EngineVersionSchema,
        z
          .any()
          .meta({
            description:
              'The engine version setting for all queries on the workgroup. Queries on the <code>AmazonAthenaPreviewFunctionality</code> workgroup run on the preview engine regardless of this setting.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The summary information for the workgroup, which includes its name, state, description, and the date and time it was created.',
  })

export type WorkGroupSummary = z.infer<typeof WorkGroupSummarySchema>

export const WorkGroupsListSchema = z.array(WorkGroupSummarySchema).min(0).max(50)

export type WorkGroupsList = z.infer<typeof WorkGroupsListSchema>

export const ListWorkGroupsOutputSchema = z.object({
  WorkGroups: z
    .intersection(
      WorkGroupsListSchema,
      z
        .any()
        .meta({
          description:
            'A list of <a>WorkGroupSummary</a> objects that include the names, descriptions, creation times, and states for each workgroup.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
    )
    .exactOptional(),
})

export type ListWorkGroupsOutput = z.infer<typeof ListWorkGroupsOutputSchema>

export const MaxWorkGroupsCountSchema = z.int().min(1).max(50)

export type MaxWorkGroupsCount = z.infer<typeof MaxWorkGroupsCountSchema>

export const ListWorkGroupsInputSchema = z.object({
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'A token generated by the Athena service that specifies where to continue pagination if a previous request was truncated. To obtain the next set of pages, pass in the <code>NextToken</code> from the response object of the previous page call.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxWorkGroupsCountSchema,
      z.any().meta({ description: 'The maximum number of workgroups to return in this request.' }),
    )
    .exactOptional(),
})

export type ListWorkGroupsInput = z.infer<typeof ListWorkGroupsInputSchema>

export const PutCapacityAssignmentConfigurationOutputSchema = z.object({})

export type PutCapacityAssignmentConfigurationOutput = z.infer<
  typeof PutCapacityAssignmentConfigurationOutputSchema
>

export const PutCapacityAssignmentConfigurationInputSchema = z.object({
  CapacityReservationName: z.intersection(
    CapacityReservationNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the capacity reservation to put a capacity assignment configuration for.',
      }),
  ),
  CapacityAssignments: z.intersection(
    CapacityAssignmentsListSchema,
    z
      .any()
      .meta({ description: 'The list of assignments for the capacity assignment configuration.' }),
  ),
})

export type PutCapacityAssignmentConfigurationInput = z.infer<
  typeof PutCapacityAssignmentConfigurationInputSchema
>

export const StartCalculationExecutionResponseSchema = z.object({
  CalculationExecutionId: z
    .intersection(
      CalculationExecutionIdSchema,
      z.any().meta({ description: 'The calculation execution UUID.' }),
    )
    .exactOptional(),
  State: z
    .intersection(
      CalculationExecutionStateSchema,
      z
        .any()
        .meta({
          description:
            '<p> <code>CREATING</code> - The calculation is in the process of being created.</p> <p> <code>CREATED</code> - The calculation has been created and is ready to run.</p> <p> <code>QUEUED</code> - The calculation has been queued for processing.</p> <p> <code>RUNNING</code> - The calculation is running.</p> <p> <code>CANCELING</code> - A request to cancel the calculation has been received and the system is working to stop it.</p> <p> <code>CANCELED</code> - The calculation is no longer running as the result of a cancel request.</p> <p> <code>COMPLETED</code> - The calculation has completed without error.</p> <p> <code>FAILED</code> - The calculation failed and is no longer running.</p>',
        }),
    )
    .exactOptional(),
})

export type StartCalculationExecutionResponse = z.infer<
  typeof StartCalculationExecutionResponseSchema
>

export const CalculationConfigurationSchema = z
  .object({
    CodeBlock: z
      .intersection(
        CodeBlockSchema,
        z.any().meta({ description: 'A string that contains the code for the calculation.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains configuration information for the calculation.' })

export type CalculationConfiguration = z.infer<typeof CalculationConfigurationSchema>

export const StartCalculationExecutionRequestSchema = z.object({
  SessionId: z.intersection(SessionIdSchema, z.any().meta({ description: 'The session ID.' })),
  Description: z
    .intersection(
      DescriptionStringSchema,
      z.any().meta({ description: 'A description of the calculation.' }),
    )
    .exactOptional(),
  CalculationConfiguration: z
    .intersection(
      CalculationConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Contains configuration information for the calculation.Kepler Post GA Tasks : https://sim.amazon.com/issues/ATHENA-39828',
          deprecated: true,
        }),
    )
    .exactOptional(),
  CodeBlock: z
    .intersection(
      CodeBlockSchema,
      z.any().meta({ description: 'A string that contains the code of the calculation.' }),
    )
    .exactOptional(),
  ClientRequestToken: z
    .intersection(
      IdempotencyTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>A unique case-sensitive string used to ensure the request to create the calculation is idempotent (executes only once). If another <code>StartCalculationExecutionRequest</code> is received, the same response is returned and another calculation is not created. If a parameter has changed, an error is returned.</p> <important> <p>This token is listed as not required because Amazon Web Services SDKs (for example the Amazon Web Services SDK for Java) auto-generate the token for users. If you are not using the Amazon Web Services SDK or the Amazon Web Services CLI, you must provide this token or the action will fail.</p> </important>',
        }),
    )
    .exactOptional(),
})

export type StartCalculationExecutionRequest = z.infer<
  typeof StartCalculationExecutionRequestSchema
>

export const StartQueryExecutionOutputSchema = z.object({
  QueryExecutionId: z
    .intersection(
      QueryExecutionIdSchema,
      z
        .any()
        .meta({ description: 'The unique ID of the query that ran as a result of this request.' }),
    )
    .exactOptional(),
})

export type StartQueryExecutionOutput = z.infer<typeof StartQueryExecutionOutputSchema>

export const StartQueryExecutionInputSchema = z.object({
  QueryString: z.intersection(
    QueryStringSchema,
    z.any().meta({ description: 'The SQL query statements to be executed.' }),
  ),
  ClientRequestToken: z
    .intersection(
      IdempotencyTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>A unique case-sensitive string used to ensure the request to create the query is idempotent (executes only once). If another <code>StartQueryExecution</code> request is received, the same response is returned and another query is not created. If a parameter has changed, for example, the <code>QueryString</code>, an error is returned.</p> <important> <p>This token is listed as not required because Amazon Web Services SDKs (for example the Amazon Web Services SDK for Java) auto-generate the token for users. If you are not using the Amazon Web Services SDK or the Amazon Web Services CLI, you must provide this token or the action will fail.</p> </important>',
        }),
    )
    .exactOptional(),
  QueryExecutionContext: z
    .intersection(
      QueryExecutionContextSchema,
      z.any().meta({ description: 'The database within which the query executes.' }),
    )
    .exactOptional(),
  ResultConfiguration: z
    .intersection(
      ResultConfigurationSchema,
      z
        .any()
        .meta({
          description:
            "Specifies information about where and how to save the results of the query execution. If the query runs in a workgroup, then workgroup's settings may override query settings. This affects the query results location. The workgroup settings override is specified in EnforceWorkGroupConfiguration (true/false) in the WorkGroupConfiguration. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a>.",
        }),
    )
    .exactOptional(),
  WorkGroup: z
    .intersection(
      WorkGroupNameSchema,
      z
        .any()
        .meta({ description: 'The name of the workgroup in which the query is being started.' }),
    )
    .exactOptional(),
  ExecutionParameters: z
    .intersection(
      ExecutionParametersSchema,
      z
        .any()
        .meta({
          description:
            'A list of values for the parameters in a query. The values are applied sequentially to the parameters in the query in the order in which the parameters occur.',
        }),
    )
    .exactOptional(),
  ResultReuseConfiguration: z
    .intersection(
      ResultReuseConfigurationSchema,
      z.any().meta({ description: 'Specifies the query result reuse behavior for the query.' }),
    )
    .exactOptional(),
})

export type StartQueryExecutionInput = z.infer<typeof StartQueryExecutionInputSchema>

export const StartSessionResponseSchema = z.object({
  SessionId: z
    .intersection(SessionIdSchema, z.any().meta({ description: 'The session ID.' }))
    .exactOptional(),
  State: z
    .intersection(
      SessionStateSchema,
      z
        .any()
        .meta({
          description:
            '<p>The state of the session. A description of each state follows.</p> <p> <code>CREATING</code> - The session is being started, including acquiring resources.</p> <p> <code>CREATED</code> - The session has been started.</p> <p> <code>IDLE</code> - The session is able to accept a calculation.</p> <p> <code>BUSY</code> - The session is processing another task and is unable to accept a calculation.</p> <p> <code>TERMINATING</code> - The session is in the process of shutting down.</p> <p> <code>TERMINATED</code> - The session and its resources are no longer running.</p> <p> <code>DEGRADED</code> - The session has no healthy coordinators.</p> <p> <code>FAILED</code> - Due to a failure, the session and its resources are no longer running.</p>',
        }),
    )
    .exactOptional(),
})

export type StartSessionResponse = z.infer<typeof StartSessionResponseSchema>

export const SessionIdleTimeoutInMinutesSchema = z.int().min(1).max(480)

export type SessionIdleTimeoutInMinutes = z.infer<typeof SessionIdleTimeoutInMinutesSchema>

export const StartSessionRequestSchema = z.object({
  Description: z
    .intersection(
      DescriptionStringSchema,
      z.any().meta({ description: 'The session description.' }),
    )
    .exactOptional(),
  WorkGroup: z.intersection(
    WorkGroupNameSchema,
    z.any().meta({ description: 'The workgroup to which the session belongs.' }),
  ),
  EngineConfiguration: z.intersection(
    EngineConfigurationSchema,
    z
      .any()
      .meta({
        description:
          'Contains engine data processing unit (DPU) configuration settings and parameter mappings.',
      }),
  ),
  NotebookVersion: z
    .intersection(
      NameStringSchema,
      z
        .any()
        .meta({
          description:
            'The notebook version. This value is supplied automatically for notebook sessions in the Athena console and is not required for programmatic session access. The only valid notebook version is <code>Athena notebook version 1</code>. If you specify a value for <code>NotebookVersion</code>, you must also specify a value for <code>NotebookId</code>. See <a>EngineConfiguration$AdditionalConfigs</a>.',
        }),
    )
    .exactOptional(),
  SessionIdleTimeoutInMinutes: z
    .intersection(
      SessionIdleTimeoutInMinutesSchema,
      z.any().meta({ description: 'The idle timeout in minutes for the session.' }),
    )
    .exactOptional(),
  ClientRequestToken: z
    .intersection(
      IdempotencyTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>A unique case-sensitive string used to ensure the request to create the session is idempotent (executes only once). If another <code>StartSessionRequest</code> is received, the same response is returned and another session is not created. If a parameter has changed, an error is returned.</p> <important> <p>This token is listed as not required because Amazon Web Services SDKs (for example the Amazon Web Services SDK for Java) auto-generate the token for users. If you are not using the Amazon Web Services SDK or the Amazon Web Services CLI, you must provide this token or the action will fail.</p> </important>',
        }),
    )
    .exactOptional(),
})

export type StartSessionRequest = z.infer<typeof StartSessionRequestSchema>

export const SessionAlreadyExistsExceptionSchema = z.any()

export type SessionAlreadyExistsException = z.infer<typeof SessionAlreadyExistsExceptionSchema>

export const StopCalculationExecutionResponseSchema = z.object({
  State: z
    .intersection(
      CalculationExecutionStateSchema,
      z
        .any()
        .meta({
          description:
            '<p> <code>CREATING</code> - The calculation is in the process of being created.</p> <p> <code>CREATED</code> - The calculation has been created and is ready to run.</p> <p> <code>QUEUED</code> - The calculation has been queued for processing.</p> <p> <code>RUNNING</code> - The calculation is running.</p> <p> <code>CANCELING</code> - A request to cancel the calculation has been received and the system is working to stop it.</p> <p> <code>CANCELED</code> - The calculation is no longer running as the result of a cancel request.</p> <p> <code>COMPLETED</code> - The calculation has completed without error.</p> <p> <code>FAILED</code> - The calculation failed and is no longer running.</p>',
        }),
    )
    .exactOptional(),
})

export type StopCalculationExecutionResponse = z.infer<
  typeof StopCalculationExecutionResponseSchema
>

export const StopCalculationExecutionRequestSchema = z.object({
  CalculationExecutionId: z.intersection(
    CalculationExecutionIdSchema,
    z.any().meta({ description: 'The calculation execution UUID.' }),
  ),
})

export type StopCalculationExecutionRequest = z.infer<typeof StopCalculationExecutionRequestSchema>

export const StopQueryExecutionOutputSchema = z.object({})

export type StopQueryExecutionOutput = z.infer<typeof StopQueryExecutionOutputSchema>

export const StopQueryExecutionInputSchema = z.object({
  QueryExecutionId: z.intersection(
    QueryExecutionIdSchema,
    z.any().meta({ description: 'The unique ID of the query execution to stop.' }),
  ),
})

export type StopQueryExecutionInput = z.infer<typeof StopQueryExecutionInputSchema>

export const TagResourceOutputSchema = z.object({})

export type TagResourceOutput = z.infer<typeof TagResourceOutputSchema>

export const TagResourceInputSchema = z.object({
  ResourceARN: z.intersection(
    AmazonResourceNameSchema,
    z
      .any()
      .meta({
        description: 'Specifies the ARN of the Athena resource to which tags are to be added.',
      }),
  ),
  Tags: z.intersection(
    TagListSchema,
    z
      .any()
      .meta({
        description:
          'A collection of one or more tags, separated by commas, to be added to an Athena resource.',
      }),
  ),
})

export type TagResourceInput = z.infer<typeof TagResourceInputSchema>

export const TerminateSessionResponseSchema = z.object({
  State: z
    .intersection(
      SessionStateSchema,
      z
        .any()
        .meta({
          description:
            '<p>The state of the session. A description of each state follows.</p> <p> <code>CREATING</code> - The session is being started, including acquiring resources.</p> <p> <code>CREATED</code> - The session has been started.</p> <p> <code>IDLE</code> - The session is able to accept a calculation.</p> <p> <code>BUSY</code> - The session is processing another task and is unable to accept a calculation.</p> <p> <code>TERMINATING</code> - The session is in the process of shutting down.</p> <p> <code>TERMINATED</code> - The session and its resources are no longer running.</p> <p> <code>DEGRADED</code> - The session has no healthy coordinators.</p> <p> <code>FAILED</code> - Due to a failure, the session and its resources are no longer running.</p>',
        }),
    )
    .exactOptional(),
})

export type TerminateSessionResponse = z.infer<typeof TerminateSessionResponseSchema>

export const TerminateSessionRequestSchema = z.object({
  SessionId: z.intersection(SessionIdSchema, z.any().meta({ description: 'The session ID.' })),
})

export type TerminateSessionRequest = z.infer<typeof TerminateSessionRequestSchema>

export const UntagResourceOutputSchema = z.object({})

export type UntagResourceOutput = z.infer<typeof UntagResourceOutputSchema>

export const TagKeyListSchema = z.array(TagKeySchema)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceInputSchema = z.object({
  ResourceARN: z.intersection(
    AmazonResourceNameSchema,
    z
      .any()
      .meta({
        description: 'Specifies the ARN of the resource from which tags are to be removed.',
      }),
  ),
  TagKeys: z.intersection(
    TagKeyListSchema,
    z
      .any()
      .meta({
        description:
          'A comma-separated list of one or more tag keys whose tags are to be removed from the specified resource.',
      }),
  ),
})

export type UntagResourceInput = z.infer<typeof UntagResourceInputSchema>

export const UpdateCapacityReservationOutputSchema = z.object({})

export type UpdateCapacityReservationOutput = z.infer<typeof UpdateCapacityReservationOutputSchema>

export const UpdateCapacityReservationInputSchema = z.object({
  TargetDpus: z.intersection(
    TargetDpusIntegerSchema,
    z.any().meta({ description: 'The new number of requested data processing units.' }),
  ),
  Name: z.intersection(
    CapacityReservationNameSchema,
    z.any().meta({ description: 'The name of the capacity reservation.' }),
  ),
})

export type UpdateCapacityReservationInput = z.infer<typeof UpdateCapacityReservationInputSchema>

export const UpdateDataCatalogOutputSchema = z.object({})

export type UpdateDataCatalogOutput = z.infer<typeof UpdateDataCatalogOutputSchema>

export const UpdateDataCatalogInputSchema = z.object({
  Name: z.intersection(
    CatalogNameStringSchema,
    z
      .any()
      .meta({
        description:
          'The name of the data catalog to update. The catalog name must be unique for the Amazon Web Services account and can use a maximum of 127 alphanumeric, underscore, at sign, or hyphen characters. The remainder of the length constraint of 256 is reserved for use by Athena.',
      }),
  ),
  Type: z.intersection(
    DataCatalogTypeSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the type of data catalog to update. Specify <code>LAMBDA</code> for a federated catalog, <code>HIVE</code> for an external hive metastore, or <code>GLUE</code> for an Glue Data Catalog.',
      }),
  ),
  Description: z
    .intersection(
      DescriptionStringSchema,
      z.any().meta({ description: 'New or modified text that describes the data catalog.' }),
    )
    .exactOptional(),
  Parameters: z
    .intersection(
      ParametersMapSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the Lambda function or functions to use for updating the data catalog. This is a mapping whose values depend on the catalog type. </p> <ul> <li> <p>For the <code>HIVE</code> data catalog type, use the following syntax. The <code>metadata-function</code> parameter is required. <code>The sdk-version</code> parameter is optional and defaults to the currently supported version.</p> <p> <code>metadata-function=<i>lambda_arn</i>, sdk-version=<i>version_number</i> </code> </p> </li> <li> <p>For the <code>LAMBDA</code> data catalog type, use one of the following sets of required parameters, but not both.</p> <ul> <li> <p>If you have one Lambda function that processes metadata and another for reading the actual data, use the following syntax. Both parameters are required.</p> <p> <code>metadata-function=<i>lambda_arn</i>, record-function=<i>lambda_arn</i> </code> </p> </li> <li> <p> If you have a composite Lambda function that processes both metadata and data, use the following syntax to specify your Lambda function.</p> <p> <code>function=<i>lambda_arn</i> </code> </p> </li> </ul> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type UpdateDataCatalogInput = z.infer<typeof UpdateDataCatalogInputSchema>

export const UpdateNamedQueryOutputSchema = z.object({})

export type UpdateNamedQueryOutput = z.infer<typeof UpdateNamedQueryOutputSchema>

export const NamedQueryDescriptionStringSchema = z.string().min(0).max(1024)

export type NamedQueryDescriptionString = z.infer<typeof NamedQueryDescriptionStringSchema>

export const UpdateNamedQueryInputSchema = z.object({
  NamedQueryId: z.intersection(
    NamedQueryIdSchema,
    z.any().meta({ description: 'The unique identifier (UUID) of the query.' }),
  ),
  Name: z.intersection(NameStringSchema, z.any().meta({ description: 'The name of the query.' })),
  Description: z
    .intersection(
      NamedQueryDescriptionStringSchema,
      z.any().meta({ description: 'The query description.' }),
    )
    .exactOptional(),
  QueryString: z.intersection(
    QueryStringSchema,
    z.any().meta({ description: 'The contents of the query with all query statements.' }),
  ),
})

export type UpdateNamedQueryInput = z.infer<typeof UpdateNamedQueryInputSchema>

export const UpdateNotebookOutputSchema = z.object({})

export type UpdateNotebookOutput = z.infer<typeof UpdateNotebookOutputSchema>

export const UpdateNotebookInputSchema = z.object({
  NotebookId: z.intersection(
    NotebookIdSchema,
    z.any().meta({ description: 'The ID of the notebook to update.' }),
  ),
  Payload: z.intersection(
    PayloadSchema,
    z.any().meta({ description: 'The updated content for the notebook.' }),
  ),
  Type: z.intersection(
    NotebookTypeSchema,
    z
      .any()
      .meta({
        description:
          'The notebook content type. Currently, the only valid type is <code>IPYNB</code>.',
      }),
  ),
  SessionId: z
    .intersection(
      SessionIdSchema,
      z
        .any()
        .meta({
          description:
            'The active notebook session ID. Required if the notebook has an active session.',
        }),
    )
    .exactOptional(),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>A unique case-sensitive string used to ensure the request to create the notebook is idempotent (executes only once).</p> <important> <p>This token is listed as not required because Amazon Web Services SDKs (for example the Amazon Web Services SDK for Java) auto-generate the token for you. If you are not using the Amazon Web Services SDK or the Amazon Web Services CLI, you must provide this token or the action will fail.</p> </important>',
        }),
    )
    .exactOptional(),
})

export type UpdateNotebookInput = z.infer<typeof UpdateNotebookInputSchema>

export const UpdateNotebookMetadataOutputSchema = z.object({})

export type UpdateNotebookMetadataOutput = z.infer<typeof UpdateNotebookMetadataOutputSchema>

export const UpdateNotebookMetadataInputSchema = z.object({
  NotebookId: z.intersection(
    NotebookIdSchema,
    z.any().meta({ description: 'The ID of the notebook to update the metadata for.' }),
  ),
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>A unique case-sensitive string used to ensure the request to create the notebook is idempotent (executes only once).</p> <important> <p>This token is listed as not required because Amazon Web Services SDKs (for example the Amazon Web Services SDK for Java) auto-generate the token for you. If you are not using the Amazon Web Services SDK or the Amazon Web Services CLI, you must provide this token or the action will fail.</p> </important>',
        }),
    )
    .exactOptional(),
  Name: z.intersection(
    NotebookNameSchema,
    z.any().meta({ description: 'The name to update the notebook to.' }),
  ),
})

export type UpdateNotebookMetadataInput = z.infer<typeof UpdateNotebookMetadataInputSchema>

export const UpdatePreparedStatementOutputSchema = z.object({})

export type UpdatePreparedStatementOutput = z.infer<typeof UpdatePreparedStatementOutputSchema>

export const UpdatePreparedStatementInputSchema = z.object({
  StatementName: z.intersection(
    StatementNameSchema,
    z.any().meta({ description: 'The name of the prepared statement.' }),
  ),
  WorkGroup: z.intersection(
    WorkGroupNameSchema,
    z.any().meta({ description: 'The workgroup for the prepared statement.' }),
  ),
  QueryStatement: z.intersection(
    QueryStringSchema,
    z.any().meta({ description: 'The query string for the prepared statement.' }),
  ),
  Description: z
    .intersection(
      DescriptionStringSchema,
      z.any().meta({ description: 'The description of the prepared statement.' }),
    )
    .exactOptional(),
})

export type UpdatePreparedStatementInput = z.infer<typeof UpdatePreparedStatementInputSchema>

export const UpdateWorkGroupOutputSchema = z.object({})

export type UpdateWorkGroupOutput = z.infer<typeof UpdateWorkGroupOutputSchema>

export const ResultConfigurationUpdatesSchema = z
  .object({
    OutputLocation: z
      .intersection(
        ResultOutputLocationSchema,
        z
          .any()
          .meta({
            description:
              'The location in Amazon S3 where your query and calculation results are stored, such as <code>s3://path/to/query/bucket/</code>. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/querying.html">Working with query results, recent queries, and output files</a>. If workgroup settings override client-side settings, then the query uses the location for the query results and the encryption configuration that are specified for the workgroup. The "workgroup settings override" is specified in <code>EnforceWorkGroupConfiguration</code> (true/false) in the <code>WorkGroupConfiguration</code>. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a>.',
          }),
      )
      .exactOptional(),
    RemoveOutputLocation: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              'If set to "true", indicates that the previously-specified query results location (also known as a client-side setting) for queries in this workgroup should be ignored and set to null. If set to "false" or not set, and a value is present in the <code>OutputLocation</code> in <code>ResultConfigurationUpdates</code> (the client-side setting), the <code>OutputLocation</code> in the workgroup\'s <code>ResultConfiguration</code> will be updated with the new value. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/workgroups-settings-override.html">Workgroup Settings Override Client-Side Settings</a>.',
          }),
      )
      .exactOptional(),
    EncryptionConfiguration: z
      .intersection(
        EncryptionConfigurationSchema,
        z
          .any()
          .meta({ description: 'The encryption configuration for query and calculation results.' }),
      )
      .exactOptional(),
    RemoveEncryptionConfiguration: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              'If set to "true", indicates that the previously-specified encryption configuration (also known as the client-side setting) for queries in this workgroup should be ignored and set to null. If set to "false" or not set, and a value is present in the <code>EncryptionConfiguration</code> in <code>ResultConfigurationUpdates</code> (the client-side setting), the <code>EncryptionConfiguration</code> in the workgroup\'s <code>ResultConfiguration</code> will be updated with the new value. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/workgroups-settings-override.html">Workgroup Settings Override Client-Side Settings</a>.',
          }),
      )
      .exactOptional(),
    ExpectedBucketOwner: z
      .intersection(
        AwsAccountIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Web Services account ID that you expect to be the owner of the Amazon S3 bucket specified by <a>ResultConfiguration$OutputLocation</a>. If set, Athena uses the value for <code>ExpectedBucketOwner</code> when it makes Amazon S3 calls to your specified output location. If the <code>ExpectedBucketOwner</code> Amazon Web Services account ID does not match the actual owner of the Amazon S3 bucket, the call fails with a permissions error.</p> <p>If workgroup settings override client-side settings, then the query uses the <code>ExpectedBucketOwner</code> setting that is specified for the workgroup, and also uses the location for storing query results specified in the workgroup. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a> and <a href="https://docs.aws.amazon.com/athena/latest/ug/workgroups-settings-override.html">Workgroup Settings Override Client-Side Settings</a>.</p>',
          }),
      )
      .exactOptional(),
    RemoveExpectedBucketOwner: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              'If set to "true", removes the Amazon Web Services account ID previously specified for <a>ResultConfiguration$ExpectedBucketOwner</a>. If set to "false" or not set, and a value is present in the <code>ExpectedBucketOwner</code> in <code>ResultConfigurationUpdates</code> (the client-side setting), the <code>ExpectedBucketOwner</code> in the workgroup\'s <code>ResultConfiguration</code> is updated with the new value. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/workgroups-settings-override.html">Workgroup Settings Override Client-Side Settings</a>.',
          }),
      )
      .exactOptional(),
    AclConfiguration: z
      .intersection(
        AclConfigurationSchema,
        z.any().meta({ description: 'The ACL configuration for the query results.' }),
      )
      .exactOptional(),
    RemoveAclConfiguration: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              'If set to <code>true</code>, indicates that the previously-specified ACL configuration for queries in this workgroup should be ignored and set to null. If set to <code>false</code> or not set, and a value is present in the <code>AclConfiguration</code> of <code>ResultConfigurationUpdates</code>, the <code>AclConfiguration</code> in the workgroup\'s <code>ResultConfiguration</code> is updated with the new value. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/workgroups-settings-override.html">Workgroup Settings Override Client-Side Settings</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The information about the updates in the query results, such as output location and encryption configuration for the query results.',
  })

export type ResultConfigurationUpdates = z.infer<typeof ResultConfigurationUpdatesSchema>

export const WorkGroupConfigurationUpdatesSchema = z
  .object({
    EnforceWorkGroupConfiguration: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              'If set to "true", the settings for the workgroup override client-side settings. If set to "false" client-side settings are used. For more information, see <a href="https://docs.aws.amazon.com/athena/latest/ug/workgroups-settings-override.html">Workgroup Settings Override Client-Side Settings</a>.',
          }),
      )
      .exactOptional(),
    ResultConfigurationUpdates: z
      .intersection(
        ResultConfigurationUpdatesSchema,
        z
          .any()
          .meta({
            description:
              'The result configuration information about the queries in this workgroup that will be updated. Includes the updated results location and an updated option for encrypting query results.',
          }),
      )
      .exactOptional(),
    PublishCloudWatchMetricsEnabled: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether this workgroup enables publishing metrics to Amazon CloudWatch.',
          }),
      )
      .exactOptional(),
    BytesScannedCutoffPerQuery: z
      .intersection(
        BytesScannedCutoffValueSchema,
        z
          .any()
          .meta({
            description:
              'The upper limit (cutoff) for the amount of bytes a single query in a workgroup is allowed to scan.',
          }),
      )
      .exactOptional(),
    RemoveBytesScannedCutoffPerQuery: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates that the data usage control limit per query is removed. <a>WorkGroupConfiguration$BytesScannedCutoffPerQuery</a> ',
          }),
      )
      .exactOptional(),
    RequesterPaysEnabled: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              'If set to <code>true</code>, allows members assigned to a workgroup to specify Amazon S3 Requester Pays buckets in queries. If set to <code>false</code>, workgroup members cannot query data from Requester Pays buckets, and queries that retrieve data from Requester Pays buckets cause an error. The default is <code>false</code>. For more information about Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/RequesterPaysBuckets.html">Requester Pays Buckets</a> in the <i>Amazon Simple Storage Service Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    EngineVersion: z
      .intersection(
        EngineVersionSchema,
        z
          .any()
          .meta({
            description:
              'The engine version requested when a workgroup is updated. After the update, all queries on the workgroup run on the requested engine version. If no value was previously set, the default is Auto. Queries on the <code>AmazonAthenaPreviewFunctionality</code> workgroup run on the preview engine regardless of this setting.',
          }),
      )
      .exactOptional(),
    RemoveCustomerContentEncryptionConfiguration: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Removes content encryption configuration from an Apache Spark-enabled Athena workgroup.',
          }),
      )
      .exactOptional(),
    AdditionalConfiguration: z
      .intersection(
        NameStringSchema,
        z
          .any()
          .meta({
            description:
              'Contains a user defined string in JSON format for a Spark-enabled workgroup.',
          }),
      )
      .exactOptional(),
    ExecutionRole: z
      .intersection(
        RoleArnSchema,
        z.any().meta({ description: 'Contains the ARN of the execution role for the workgroup' }),
      )
      .exactOptional(),
    CustomerContentEncryptionConfiguration:
      CustomerContentEncryptionConfigurationSchema.exactOptional(),
    EnableMinimumEncryptionConfiguration: z
      .intersection(
        BoxedBooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Enforces a minimal level of encryption for the workgroup for query and calculation results that are written to Amazon S3. When enabled, workgroup users can set encryption only to the minimum level set by the administrator or higher when they submit queries. This setting does not apply to Spark-enabled workgroups.</p> <p>The <code>EnforceWorkGroupConfiguration</code> setting takes precedence over the <code>EnableMinimumEncryptionConfiguration</code> flag. This means that if <code>EnforceWorkGroupConfiguration</code> is true, the <code>EnableMinimumEncryptionConfiguration</code> flag is ignored, and the workgroup configuration for encryption is used.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration information that will be updated for this workgroup, which includes the location in Amazon S3 where query and calculation results are stored, the encryption option, if any, used for query results, whether the Amazon CloudWatch Metrics are enabled for the workgroup, whether the workgroup settings override the client-side settings, and the data usage limit for the amount of bytes scanned per query, if it is specified.',
  })

export type WorkGroupConfigurationUpdates = z.infer<typeof WorkGroupConfigurationUpdatesSchema>

export const UpdateWorkGroupInputSchema = z.object({
  WorkGroup: z.intersection(
    WorkGroupNameSchema,
    z.any().meta({ description: 'The specified workgroup that will be updated.' }),
  ),
  Description: z
    .intersection(
      WorkGroupDescriptionStringSchema,
      z.any().meta({ description: 'The workgroup description.' }),
    )
    .exactOptional(),
  ConfigurationUpdates: z
    .intersection(
      WorkGroupConfigurationUpdatesSchema,
      z.any().meta({ description: 'Contains configuration updates for an Athena SQL workgroup.' }),
    )
    .exactOptional(),
  State: z
    .intersection(
      WorkGroupStateSchema,
      z
        .any()
        .meta({ description: 'The workgroup state that will be updated for the given workgroup.' }),
    )
    .exactOptional(),
})

export type UpdateWorkGroupInput = z.infer<typeof UpdateWorkGroupInputSchema>

export const KeyStringSchema = z.string().min(1).max(255)

export type KeyString = z.infer<typeof KeyStringSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAmazonAthenaBatchGetNamedQueryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.BatchGetNamedQuery'),
  }),
  json: BatchGetNamedQueryInputSchema,
  response: BatchGetNamedQueryOutputSchema,
})

export const postXAmzTargetAmazonAthenaBatchGetPreparedStatementHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.BatchGetPreparedStatement'),
  }),
  json: BatchGetPreparedStatementInputSchema,
  response: BatchGetPreparedStatementOutputSchema,
})

export const postXAmzTargetAmazonAthenaBatchGetQueryExecutionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.BatchGetQueryExecution'),
  }),
  json: BatchGetQueryExecutionInputSchema,
  response: BatchGetQueryExecutionOutputSchema,
})

export const postXAmzTargetAmazonAthenaCancelCapacityReservationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.CancelCapacityReservation'),
  }),
  json: CancelCapacityReservationInputSchema,
  response: CancelCapacityReservationOutputSchema,
})

export const postXAmzTargetAmazonAthenaCreateCapacityReservationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.CreateCapacityReservation'),
  }),
  json: CreateCapacityReservationInputSchema,
  response: CreateCapacityReservationOutputSchema,
})

export const postXAmzTargetAmazonAthenaCreateDataCatalogHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.CreateDataCatalog'),
  }),
  json: CreateDataCatalogInputSchema,
  response: CreateDataCatalogOutputSchema,
})

export const postXAmzTargetAmazonAthenaCreateNamedQueryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.CreateNamedQuery'),
  }),
  json: CreateNamedQueryInputSchema,
  response: CreateNamedQueryOutputSchema,
})

export const postXAmzTargetAmazonAthenaCreateNotebookHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.CreateNotebook'),
  }),
  json: CreateNotebookInputSchema,
  response: CreateNotebookOutputSchema,
})

export const postXAmzTargetAmazonAthenaCreatePreparedStatementHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.CreatePreparedStatement'),
  }),
  json: CreatePreparedStatementInputSchema,
  response: CreatePreparedStatementOutputSchema,
})

export const postXAmzTargetAmazonAthenaCreatePresignedNotebookUrlHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.CreatePresignedNotebookUrl'),
  }),
  json: CreatePresignedNotebookUrlRequestSchema,
  response: CreatePresignedNotebookUrlResponseSchema,
})

export const postXAmzTargetAmazonAthenaCreateWorkGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.CreateWorkGroup'),
  }),
  json: CreateWorkGroupInputSchema,
  response: CreateWorkGroupOutputSchema,
})

export const postXAmzTargetAmazonAthenaDeleteCapacityReservationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.DeleteCapacityReservation'),
  }),
  json: DeleteCapacityReservationInputSchema,
  response: DeleteCapacityReservationOutputSchema,
})

export const postXAmzTargetAmazonAthenaDeleteDataCatalogHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.DeleteDataCatalog'),
  }),
  json: DeleteDataCatalogInputSchema,
  response: DeleteDataCatalogOutputSchema,
})

export const postXAmzTargetAmazonAthenaDeleteNamedQueryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.DeleteNamedQuery'),
  }),
  json: DeleteNamedQueryInputSchema,
  response: DeleteNamedQueryOutputSchema,
})

export const postXAmzTargetAmazonAthenaDeleteNotebookHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.DeleteNotebook'),
  }),
  json: DeleteNotebookInputSchema,
  response: DeleteNotebookOutputSchema,
})

export const postXAmzTargetAmazonAthenaDeletePreparedStatementHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.DeletePreparedStatement'),
  }),
  json: DeletePreparedStatementInputSchema,
  response: DeletePreparedStatementOutputSchema,
})

export const postXAmzTargetAmazonAthenaDeleteWorkGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.DeleteWorkGroup'),
  }),
  json: DeleteWorkGroupInputSchema,
  response: DeleteWorkGroupOutputSchema,
})

export const postXAmzTargetAmazonAthenaExportNotebookHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.ExportNotebook'),
  }),
  json: ExportNotebookInputSchema,
  response: ExportNotebookOutputSchema,
})

export const postXAmzTargetAmazonAthenaGetCalculationExecutionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.GetCalculationExecution'),
  }),
  json: GetCalculationExecutionRequestSchema,
  response: GetCalculationExecutionResponseSchema,
})

export const postXAmzTargetAmazonAthenaGetCalculationExecutionCodeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.GetCalculationExecutionCode'),
  }),
  json: GetCalculationExecutionCodeRequestSchema,
  response: GetCalculationExecutionCodeResponseSchema,
})

export const postXAmzTargetAmazonAthenaGetCalculationExecutionStatusHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.GetCalculationExecutionStatus'),
  }),
  json: GetCalculationExecutionStatusRequestSchema,
  response: GetCalculationExecutionStatusResponseSchema,
})

export const postXAmzTargetAmazonAthenaGetCapacityAssignmentConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.GetCapacityAssignmentConfiguration'),
  }),
  json: GetCapacityAssignmentConfigurationInputSchema,
  response: GetCapacityAssignmentConfigurationOutputSchema,
})

export const postXAmzTargetAmazonAthenaGetCapacityReservationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.GetCapacityReservation'),
  }),
  json: GetCapacityReservationInputSchema,
  response: GetCapacityReservationOutputSchema,
})

export const postXAmzTargetAmazonAthenaGetDataCatalogHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.GetDataCatalog'),
  }),
  json: GetDataCatalogInputSchema,
  response: GetDataCatalogOutputSchema,
})

export const postXAmzTargetAmazonAthenaGetDatabaseHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.GetDatabase'),
  }),
  json: GetDatabaseInputSchema,
  response: GetDatabaseOutputSchema,
})

export const postXAmzTargetAmazonAthenaGetNamedQueryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.GetNamedQuery'),
  }),
  json: GetNamedQueryInputSchema,
  response: GetNamedQueryOutputSchema,
})

export const postXAmzTargetAmazonAthenaGetNotebookMetadataHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.GetNotebookMetadata'),
  }),
  json: GetNotebookMetadataInputSchema,
  response: GetNotebookMetadataOutputSchema,
})

export const postXAmzTargetAmazonAthenaGetPreparedStatementHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.GetPreparedStatement'),
  }),
  json: GetPreparedStatementInputSchema,
  response: GetPreparedStatementOutputSchema,
})

export const postXAmzTargetAmazonAthenaGetQueryExecutionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.GetQueryExecution'),
  }),
  json: GetQueryExecutionInputSchema,
  response: GetQueryExecutionOutputSchema,
})

export const postXAmzTargetAmazonAthenaGetQueryResultsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.GetQueryResults'),
  }),
  json: GetQueryResultsInputSchema,
  response: GetQueryResultsOutputSchema,
})

export const postXAmzTargetAmazonAthenaGetQueryRuntimeStatisticsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.GetQueryRuntimeStatistics'),
  }),
  json: GetQueryRuntimeStatisticsInputSchema,
  response: GetQueryRuntimeStatisticsOutputSchema,
})

export const postXAmzTargetAmazonAthenaGetSessionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.GetSession'),
  }),
  json: GetSessionRequestSchema,
  response: GetSessionResponseSchema,
})

export const postXAmzTargetAmazonAthenaGetSessionStatusHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.GetSessionStatus'),
  }),
  json: GetSessionStatusRequestSchema,
  response: GetSessionStatusResponseSchema,
})

export const postXAmzTargetAmazonAthenaGetTableMetadataHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.GetTableMetadata'),
  }),
  json: GetTableMetadataInputSchema,
  response: GetTableMetadataOutputSchema,
})

export const postXAmzTargetAmazonAthenaGetWorkGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.GetWorkGroup'),
  }),
  json: GetWorkGroupInputSchema,
  response: GetWorkGroupOutputSchema,
})

export const postXAmzTargetAmazonAthenaImportNotebookHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.ImportNotebook'),
  }),
  json: ImportNotebookInputSchema,
  response: ImportNotebookOutputSchema,
})

export const postXAmzTargetAmazonAthenaListApplicationDPUSizesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.ListApplicationDPUSizes'),
  }),
  json: ListApplicationDPUSizesInputSchema,
  response: ListApplicationDPUSizesOutputSchema,
})

export const postXAmzTargetAmazonAthenaListCalculationExecutionsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.ListCalculationExecutions'),
  }),
  json: ListCalculationExecutionsRequestSchema,
  response: ListCalculationExecutionsResponseSchema,
})

export const postXAmzTargetAmazonAthenaListCapacityReservationsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.ListCapacityReservations'),
  }),
  json: ListCapacityReservationsInputSchema,
  response: ListCapacityReservationsOutputSchema,
})

export const postXAmzTargetAmazonAthenaListDataCatalogsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.ListDataCatalogs'),
  }),
  json: ListDataCatalogsInputSchema,
  response: ListDataCatalogsOutputSchema,
})

export const postXAmzTargetAmazonAthenaListDatabasesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.ListDatabases'),
  }),
  json: ListDatabasesInputSchema,
  response: ListDatabasesOutputSchema,
})

export const postXAmzTargetAmazonAthenaListEngineVersionsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.ListEngineVersions'),
  }),
  json: ListEngineVersionsInputSchema,
  response: ListEngineVersionsOutputSchema,
})

export const postXAmzTargetAmazonAthenaListExecutorsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.ListExecutors'),
  }),
  json: ListExecutorsRequestSchema,
  response: ListExecutorsResponseSchema,
})

export const postXAmzTargetAmazonAthenaListNamedQueriesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.ListNamedQueries'),
  }),
  json: ListNamedQueriesInputSchema,
  response: ListNamedQueriesOutputSchema,
})

export const postXAmzTargetAmazonAthenaListNotebookMetadataHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.ListNotebookMetadata'),
  }),
  json: ListNotebookMetadataInputSchema,
  response: ListNotebookMetadataOutputSchema,
})

export const postXAmzTargetAmazonAthenaListNotebookSessionsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.ListNotebookSessions'),
  }),
  json: ListNotebookSessionsRequestSchema,
  response: ListNotebookSessionsResponseSchema,
})

export const postXAmzTargetAmazonAthenaListPreparedStatementsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.ListPreparedStatements'),
  }),
  json: ListPreparedStatementsInputSchema,
  response: ListPreparedStatementsOutputSchema,
})

export const postXAmzTargetAmazonAthenaListQueryExecutionsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.ListQueryExecutions'),
  }),
  json: ListQueryExecutionsInputSchema,
  response: ListQueryExecutionsOutputSchema,
})

export const postXAmzTargetAmazonAthenaListSessionsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.ListSessions'),
  }),
  json: ListSessionsRequestSchema,
  response: ListSessionsResponseSchema,
})

export const postXAmzTargetAmazonAthenaListTableMetadataHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.ListTableMetadata'),
  }),
  json: ListTableMetadataInputSchema,
  response: ListTableMetadataOutputSchema,
})

export const postXAmzTargetAmazonAthenaListTagsForResourceHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.ListTagsForResource'),
  }),
  json: ListTagsForResourceInputSchema,
  response: ListTagsForResourceOutputSchema,
})

export const postXAmzTargetAmazonAthenaListWorkGroupsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.ListWorkGroups'),
  }),
  json: ListWorkGroupsInputSchema,
  response: ListWorkGroupsOutputSchema,
})

export const postXAmzTargetAmazonAthenaPutCapacityAssignmentConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.PutCapacityAssignmentConfiguration'),
  }),
  json: PutCapacityAssignmentConfigurationInputSchema,
  response: PutCapacityAssignmentConfigurationOutputSchema,
})

export const postXAmzTargetAmazonAthenaStartCalculationExecutionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.StartCalculationExecution'),
  }),
  json: StartCalculationExecutionRequestSchema,
  response: StartCalculationExecutionResponseSchema,
})

export const postXAmzTargetAmazonAthenaStartQueryExecutionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.StartQueryExecution'),
  }),
  json: StartQueryExecutionInputSchema,
  response: StartQueryExecutionOutputSchema,
})

export const postXAmzTargetAmazonAthenaStartSessionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.StartSession'),
  }),
  json: StartSessionRequestSchema,
  response: StartSessionResponseSchema,
})

export const postXAmzTargetAmazonAthenaStopCalculationExecutionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.StopCalculationExecution'),
  }),
  json: StopCalculationExecutionRequestSchema,
  response: StopCalculationExecutionResponseSchema,
})

export const postXAmzTargetAmazonAthenaStopQueryExecutionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.StopQueryExecution'),
  }),
  json: StopQueryExecutionInputSchema,
  response: StopQueryExecutionOutputSchema,
})

export const postXAmzTargetAmazonAthenaTagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.TagResource'),
  }),
  json: TagResourceInputSchema,
  response: TagResourceOutputSchema,
})

export const postXAmzTargetAmazonAthenaTerminateSessionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.TerminateSession'),
  }),
  json: TerminateSessionRequestSchema,
  response: TerminateSessionResponseSchema,
})

export const postXAmzTargetAmazonAthenaUntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.UntagResource'),
  }),
  json: UntagResourceInputSchema,
  response: UntagResourceOutputSchema,
})

export const postXAmzTargetAmazonAthenaUpdateCapacityReservationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.UpdateCapacityReservation'),
  }),
  json: UpdateCapacityReservationInputSchema,
  response: UpdateCapacityReservationOutputSchema,
})

export const postXAmzTargetAmazonAthenaUpdateDataCatalogHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.UpdateDataCatalog'),
  }),
  json: UpdateDataCatalogInputSchema,
  response: UpdateDataCatalogOutputSchema,
})

export const postXAmzTargetAmazonAthenaUpdateNamedQueryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.UpdateNamedQuery'),
  }),
  json: UpdateNamedQueryInputSchema,
  response: UpdateNamedQueryOutputSchema,
})

export const postXAmzTargetAmazonAthenaUpdateNotebookHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.UpdateNotebook'),
  }),
  json: UpdateNotebookInputSchema,
  response: UpdateNotebookOutputSchema,
})

export const postXAmzTargetAmazonAthenaUpdateNotebookMetadataHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.UpdateNotebookMetadata'),
  }),
  json: UpdateNotebookMetadataInputSchema,
  response: UpdateNotebookMetadataOutputSchema,
})

export const postXAmzTargetAmazonAthenaUpdatePreparedStatementHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.UpdatePreparedStatement'),
  }),
  json: UpdatePreparedStatementInputSchema,
  response: UpdatePreparedStatementOutputSchema,
})

export const postXAmzTargetAmazonAthenaUpdateWorkGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AmazonAthena.UpdateWorkGroup'),
  }),
  json: UpdateWorkGroupInputSchema,
  response: UpdateWorkGroupOutputSchema,
})
