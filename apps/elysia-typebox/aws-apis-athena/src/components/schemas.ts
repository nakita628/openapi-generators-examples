import { t } from 'elysia'

export const NameStringSchema = t.String({ minLength: 1, maxLength: 128 })

export const DescriptionStringSchema = t.String({ minLength: 1, maxLength: 1024 })

export const DatabaseStringSchema = t.String({ minLength: 1, maxLength: 255 })

export const QueryStringSchema = t.String({ minLength: 1, maxLength: 262144 })

export const NamedQueryIdSchema = t.String({ pattern: '\\S+', minLength: 1, maxLength: 128 })

export const WorkGroupNameSchema = t.String({ pattern: '[a-zA-Z0-9._-]{1,128}' })

export const NamedQuerySchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    Database: t.Intersect([DatabaseStringSchema, t.Unknown()]),
    QueryString: t.Intersect([QueryStringSchema, t.Unknown()]),
    NamedQueryId: t.Optional(t.Intersect([NamedQueryIdSchema, t.Unknown()])),
    WorkGroup: t.Optional(t.Intersect([WorkGroupNameSchema, t.Unknown()])),
  },
  {
    description:
      'A query, where <code>QueryString</code> contains the SQL statements that make up the query.',
  },
)

export const NamedQueryListSchema = t.Array(NamedQuerySchema)

export const ErrorCodeSchema = t.String({
  minLength: 1,
  maxLength: 256,
  description:
    'The error code returned when the query execution failed to process, or when the processing request for the named query failed.',
})

export const ErrorMessageSchema = t.String()

export const UnprocessedNamedQueryIdSchema = t.Object(
  {
    NamedQueryId: t.Optional(t.Intersect([NamedQueryIdSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  { description: 'Information about a named query ID that could not be processed.' },
)

export const UnprocessedNamedQueryIdListSchema = t.Array(UnprocessedNamedQueryIdSchema)

export const BatchGetNamedQueryOutputSchema = t.Object({
  NamedQueries: t.Optional(t.Intersect([NamedQueryListSchema, t.Unknown()])),
  UnprocessedNamedQueryIds: t.Optional(
    t.Intersect([UnprocessedNamedQueryIdListSchema, t.Unknown()]),
  ),
})

export const NamedQueryIdListSchema = t.Array(NamedQueryIdSchema, { minItems: 1, maxItems: 50 })

export const BatchGetNamedQueryInputSchema = t.Object(
  { NamedQueryIds: t.Intersect([NamedQueryIdListSchema, t.Unknown()]) },
  { title: 'BatchGetNamedQueryInput', description: 'Contains an array of named query IDs.' },
)

export const InternalServerExceptionSchema = t.Unknown()

export const InvalidRequestExceptionSchema = t.Unknown()

export const StatementNameSchema = t.String({
  pattern: '[a-zA-Z_][a-zA-Z0-9_@:]{1,256}',
  minLength: 1,
  maxLength: 256,
})

export const DateSchema = t.Date()

export const PreparedStatementSchema = t.Object(
  {
    StatementName: t.Optional(t.Intersect([StatementNameSchema, t.Unknown()])),
    QueryStatement: t.Optional(t.Intersect([QueryStringSchema, t.Unknown()])),
    WorkGroupName: t.Optional(t.Intersect([WorkGroupNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  { description: 'A prepared SQL statement for use with Athena.' },
)

export const PreparedStatementDetailsListSchema = t.Array(PreparedStatementSchema)

export const UnprocessedPreparedStatementNameSchema = t.Object(
  {
    StatementName: t.Optional(t.Intersect([StatementNameSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  { description: 'The name of a prepared statement that could not be returned.' },
)

export const UnprocessedPreparedStatementNameListSchema = t.Array(
  UnprocessedPreparedStatementNameSchema,
)

export const BatchGetPreparedStatementOutputSchema = t.Object({
  PreparedStatements: t.Optional(t.Intersect([PreparedStatementDetailsListSchema, t.Unknown()])),
  UnprocessedPreparedStatementNames: t.Optional(
    t.Intersect([UnprocessedPreparedStatementNameListSchema, t.Unknown()]),
  ),
})

export const PreparedStatementNameListSchema = t.Array(StatementNameSchema)

export const BatchGetPreparedStatementInputSchema = t.Object(
  {
    PreparedStatementNames: t.Intersect([PreparedStatementNameListSchema, t.Unknown()]),
    WorkGroup: t.Intersect([WorkGroupNameSchema, t.Unknown()]),
  },
  { title: 'BatchGetPreparedStatementInput' },
)

export const QueryExecutionIdSchema = t.String({ pattern: '\\S+', minLength: 1, maxLength: 128 })

export const StatementTypeSchema = t.UnionEnum(['DDL', 'DML', 'UTILITY'], { default: undefined })

export const ResultOutputLocationSchema = t.String()

export const EncryptionOptionSchema = t.UnionEnum(['SSE_S3', 'SSE_KMS', 'CSE_KMS'], {
  default: undefined,
})

export const StringSchema = t.String()

export const EncryptionConfigurationSchema = t.Object(
  {
    EncryptionOption: t.Intersect([EncryptionOptionSchema, t.Unknown()]),
    KmsKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'If query and calculation results are encrypted in Amazon S3, indicates the encryption option used (for example, <code>SSE_KMS</code> or <code>CSE_KMS</code>) and key information.',
  },
)

export const AwsAccountIdSchema = t.String({ pattern: '^[0-9]+$', minLength: 12, maxLength: 12 })

export const S3AclOptionSchema = t.Literal('BUCKET_OWNER_FULL_CONTROL')

export const AclConfigurationSchema = t.Object(
  { S3AclOption: t.Intersect([S3AclOptionSchema, t.Unknown()]) },
  {
    description:
      'Indicates that an Amazon S3 canned ACL should be set to control ownership of stored query results. When Athena stores query results in Amazon S3, the canned ACL is set with the <code>x-amz-acl</code> request header. For more information about S3 Object Ownership, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/about-object-ownership.html#object-ownership-overview">Object Ownership settings</a> in the <i>Amazon S3 User Guide</i>.',
  },
)

export const ResultConfigurationSchema = t.Object(
  {
    OutputLocation: t.Optional(t.Intersect([ResultOutputLocationSchema, t.Unknown()])),
    EncryptionConfiguration: t.Optional(t.Intersect([EncryptionConfigurationSchema, t.Unknown()])),
    ExpectedBucketOwner: t.Optional(t.Intersect([AwsAccountIdSchema, t.Unknown()])),
    AclConfiguration: t.Optional(t.Intersect([AclConfigurationSchema, t.Unknown()])),
  },
  {
    description:
      'The location in Amazon S3 where query and calculation results are stored and the encryption option, if any, used for query and calculation results. These are known as "client-side settings". If workgroup settings override client-side settings, then the query uses the workgroup settings.',
  },
)

export const BooleanSchema = t.Boolean()

export const AgeSchema = t.Integer({ minimum: 0, maximum: 10080 })

export const ResultReuseByAgeConfigurationSchema = t.Object(
  {
    Enabled: t.Intersect([BooleanSchema, t.Unknown()]),
    MaxAgeInMinutes: t.Optional(t.Intersect([AgeSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies whether previous query results are reused, and if so, their maximum age.',
  },
)

export const ResultReuseConfigurationSchema = t.Object(
  {
    ResultReuseByAgeConfiguration: t.Optional(
      t.Intersect([ResultReuseByAgeConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'Specifies the query result reuse behavior for the query.' },
)

export const CatalogNameStringSchema = t.String({ minLength: 1, maxLength: 256 })

export const QueryExecutionContextSchema = t.Object(
  {
    Database: t.Optional(t.Intersect([DatabaseStringSchema, t.Unknown()])),
    Catalog: t.Optional(t.Intersect([CatalogNameStringSchema, t.Unknown()])),
  },
  { description: 'The database and data catalog context in which the query execution occurs.' },
)

export const QueryExecutionStateSchema = t.UnionEnum(
  ['QUEUED', 'RUNNING', 'SUCCEEDED', 'FAILED', 'CANCELLED'],
  { default: undefined },
)

export const ErrorCategorySchema = t.Integer({ minimum: 1, maximum: 3 })

export const ErrorTypeSchema = t.Integer({ minimum: 0, maximum: 9999 })

export const AthenaErrorSchema = t.Object(
  {
    ErrorCategory: t.Optional(t.Intersect([ErrorCategorySchema, t.Unknown()])),
    ErrorType: t.Optional(t.Intersect([ErrorTypeSchema, t.Unknown()])),
    Retryable: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about an Athena query error. The <code>AthenaError</code> feature provides standardized error information to help you understand failed queries and take steps after a query failure occurs. <code>AthenaError</code> includes an <code>ErrorCategory</code> field that specifies whether the cause of the failed query is due to system error, user error, or other error.',
  },
)

export const QueryExecutionStatusSchema = t.Object(
  {
    State: t.Optional(t.Intersect([QueryExecutionStateSchema, t.Unknown()])),
    StateChangeReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SubmissionDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    CompletionDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    AthenaError: t.Optional(t.Intersect([AthenaErrorSchema, t.Unknown()])),
  },
  {
    description:
      'The completion date, current state, submission time, and state change reason (if applicable) for the query execution.',
  },
)

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const ResultReuseInformationSchema = t.Object(
  { ReusedPreviousResult: t.Intersect([BooleanSchema, t.Unknown()]) },
  { description: 'Contains information about whether the result of a previous query was reused.' },
)

export const QueryExecutionStatisticsSchema = t.Object(
  {
    EngineExecutionTimeInMillis: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    DataScannedInBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    DataManifestLocation: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TotalExecutionTimeInMillis: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    QueryQueueTimeInMillis: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    QueryPlanningTimeInMillis: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    ServiceProcessingTimeInMillis: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    ResultReuseInformation: t.Optional(t.Intersect([ResultReuseInformationSchema, t.Unknown()])),
  },
  {
    description:
      'The amount of data scanned during the query execution and the amount of time that it took to execute, and the type of statement that was run.',
  },
)

export const EngineVersionSchema = t.Object(
  {
    SelectedEngineVersion: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    EffectiveEngineVersion: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
  },
  {
    description:
      'The Athena engine version for running queries, or the PySpark engine version for running sessions.',
  },
)

export const ExecutionParameterSchema = t.String({ minLength: 1, maxLength: 1024 })

export const ExecutionParametersSchema = t.Array(ExecutionParameterSchema, { minItems: 1 })

export const QueryExecutionSchema = t.Object(
  {
    QueryExecutionId: t.Optional(t.Intersect([QueryExecutionIdSchema, t.Unknown()])),
    Query: t.Optional(t.Intersect([QueryStringSchema, t.Unknown()])),
    StatementType: t.Optional(t.Intersect([StatementTypeSchema, t.Unknown()])),
    ResultConfiguration: t.Optional(t.Intersect([ResultConfigurationSchema, t.Unknown()])),
    ResultReuseConfiguration: t.Optional(
      t.Intersect([ResultReuseConfigurationSchema, t.Unknown()]),
    ),
    QueryExecutionContext: t.Optional(t.Intersect([QueryExecutionContextSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([QueryExecutionStatusSchema, t.Unknown()])),
    Statistics: t.Optional(t.Intersect([QueryExecutionStatisticsSchema, t.Unknown()])),
    WorkGroup: t.Optional(t.Intersect([WorkGroupNameSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([EngineVersionSchema, t.Unknown()])),
    ExecutionParameters: t.Optional(t.Intersect([ExecutionParametersSchema, t.Unknown()])),
    SubstatementType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Information about a single instance of a query execution.' },
)

export const QueryExecutionListSchema = t.Array(QueryExecutionSchema)

export const UnprocessedQueryExecutionIdSchema = t.Object(
  {
    QueryExecutionId: t.Optional(t.Intersect([QueryExecutionIdSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  { description: 'Describes a query execution that failed to process.' },
)

export const UnprocessedQueryExecutionIdListSchema = t.Array(UnprocessedQueryExecutionIdSchema)

export const BatchGetQueryExecutionOutputSchema = t.Object({
  QueryExecutions: t.Optional(t.Intersect([QueryExecutionListSchema, t.Unknown()])),
  UnprocessedQueryExecutionIds: t.Optional(
    t.Intersect([UnprocessedQueryExecutionIdListSchema, t.Unknown()]),
  ),
})

export const QueryExecutionIdListSchema = t.Array(QueryExecutionIdSchema, {
  minItems: 1,
  maxItems: 50,
})

export const BatchGetQueryExecutionInputSchema = t.Object(
  { QueryExecutionIds: t.Intersect([QueryExecutionIdListSchema, t.Unknown()]) },
  {
    title: 'BatchGetQueryExecutionInput',
    description: 'Contains an array of query execution IDs.',
  },
)

export const CancelCapacityReservationOutputSchema = t.Object({})

export const CapacityReservationNameSchema = t.String({
  pattern: '[a-zA-Z0-9._-]+',
  minLength: 1,
  maxLength: 128,
})

export const CancelCapacityReservationInputSchema = t.Object(
  { Name: t.Intersect([CapacityReservationNameSchema, t.Unknown()]) },
  { title: 'CancelCapacityReservationInput' },
)

export const CreateCapacityReservationOutputSchema = t.Object({})

export const TargetDpusIntegerSchema = t.Integer({ minimum: 24, maximum: 9007199254740991 })

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([TagKeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
  },
  {
    description:
      'A label that you assign to a resource. Athena resources include workgroups, data catalogs, and capacity reservations. Each tag consists of a key and an optional value, both of which you define. For example, you can use tags to categorize Athena resources by purpose, owner, or environment. Use a consistent set of tag keys to make it easier to search and filter the resources in your account. For best practices, see <a href="https://docs.aws.amazon.com/whitepapers/latest/tagging-best-practices/tagging-best-practices.html">Tagging Best Practices</a>. Tag keys can be from 1 to 128 UTF-8 Unicode characters, and tag values can be from 0 to 256 UTF-8 Unicode characters. Tags can use letters and numbers representable in UTF-8, and the following characters: + - = . _ : / @. Tag keys and values are case-sensitive. Tag keys must be unique per resource. If you specify more than one tag, separate them by commas. ',
  },
)

export const TagListSchema = t.Array(TagSchema)

export const CreateCapacityReservationInputSchema = t.Object(
  {
    TargetDpus: t.Intersect([TargetDpusIntegerSchema, t.Unknown()]),
    Name: t.Intersect([CapacityReservationNameSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateCapacityReservationInput' },
)

export const CreateDataCatalogOutputSchema = t.Object({})

export const DataCatalogTypeSchema = t.UnionEnum(['LAMBDA', 'GLUE', 'HIVE'], { default: undefined })

export const ParametersMapValueSchema = t.String({ maxLength: 51200 })

export const ParametersMapSchema = t.Record(t.String(), ParametersMapValueSchema)

export const CreateDataCatalogInputSchema = t.Object(
  {
    Name: t.Intersect([CatalogNameStringSchema, t.Unknown()]),
    Type: t.Intersect([DataCatalogTypeSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersMapSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateDataCatalogInput' },
)

export const CreateNamedQueryOutputSchema = t.Object({
  NamedQueryId: t.Optional(t.Intersect([NamedQueryIdSchema, t.Unknown()])),
})

export const IdempotencyTokenSchema = t.String({ minLength: 32, maxLength: 128 })

export const CreateNamedQueryInputSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    Database: t.Intersect([DatabaseStringSchema, t.Unknown()]),
    QueryString: t.Intersect([QueryStringSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([IdempotencyTokenSchema, t.Unknown()])),
    WorkGroup: t.Optional(t.Intersect([WorkGroupNameSchema, t.Unknown()])),
  },
  { title: 'CreateNamedQueryInput' },
)

export const NotebookIdSchema = t.String({
  pattern: '[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}',
  minLength: 1,
  maxLength: 36,
})

export const CreateNotebookOutputSchema = t.Object({
  NotebookId: t.Optional(t.Intersect([NotebookIdSchema, t.Unknown()])),
})

export const NotebookNameSchema = t.String({ minLength: 1, maxLength: 255 })

export const ClientRequestTokenSchema = t.String({
  pattern: '[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}',
  minLength: 1,
  maxLength: 36,
})

export const CreateNotebookInputSchema = t.Object(
  {
    WorkGroup: t.Intersect([WorkGroupNameSchema, t.Unknown()]),
    Name: t.Intersect([NotebookNameSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  },
  { title: 'CreateNotebookInput' },
)

export const TooManyRequestsExceptionSchema = t.Unknown()

export const CreatePreparedStatementOutputSchema = t.Object({})

export const CreatePreparedStatementInputSchema = t.Object(
  {
    StatementName: t.Intersect([StatementNameSchema, t.Unknown()]),
    WorkGroup: t.Intersect([WorkGroupNameSchema, t.Unknown()]),
    QueryStatement: t.Intersect([QueryStringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
  },
  { title: 'CreatePreparedStatementInput' },
)

export const AuthTokenSchema = t.String({ maxLength: 2048 })

export const CreatePresignedNotebookUrlResponseSchema = t.Object({
  NotebookUrl: t.Intersect([StringSchema, t.Unknown()]),
  AuthToken: t.Intersect([AuthTokenSchema, t.Unknown()]),
  AuthTokenExpirationTime: t.Intersect([LongSchema, t.Unknown()]),
})

export const SessionIdSchema = t.String({ minLength: 1, maxLength: 256 })

export const CreatePresignedNotebookUrlRequestSchema = t.Object(
  { SessionId: t.Intersect([SessionIdSchema, t.Unknown()]) },
  { title: 'CreatePresignedNotebookUrlRequest' },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const CreateWorkGroupOutputSchema = t.Object({})

export const BoxedBooleanSchema = t.Boolean()

export const BytesScannedCutoffValueSchema = t.Integer({
  minimum: 10000000,
  maximum: 9007199254740991,
})

export const RoleArnSchema = t.String({
  pattern: '^arn:aws[a-z\\-]*:iam::\\d{12}:role/?[a-zA-Z_0-9+=,.@\\-_/]+$',
  minLength: 20,
  maxLength: 2048,
})

export const KmsKeySchema = t.String({
  pattern:
    '^arn:aws[a-z\\-]*:kms:([a-z0-9\\-]+):\\d{12}:key/?[a-zA-Z_0-9+=,.@\\-_/]+$|^arn:aws[a-z\\-]*:kms:([a-z0-9\\-]+):\\d{12}:alias/?[a-zA-Z_0-9+=,.@\\-_/]+$|^alias/[a-zA-Z0-9/_-]+$|[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}',
  minLength: 1,
  maxLength: 2048,
})

export const CustomerContentEncryptionConfigurationSchema = t.Object(
  { KmsKey: t.Intersect([KmsKeySchema, t.Unknown()]) },
  {
    description:
      "Specifies the KMS key that is used to encrypt the user's data stores in Athena. This setting does not apply to Athena SQL workgroups.",
  },
)

export const WorkGroupConfigurationSchema = t.Object(
  {
    ResultConfiguration: t.Optional(t.Intersect([ResultConfigurationSchema, t.Unknown()])),
    EnforceWorkGroupConfiguration: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    PublishCloudWatchMetricsEnabled: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    BytesScannedCutoffPerQuery: t.Optional(
      t.Intersect([BytesScannedCutoffValueSchema, t.Unknown()]),
    ),
    RequesterPaysEnabled: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([EngineVersionSchema, t.Unknown()])),
    AdditionalConfiguration: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    ExecutionRole: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    CustomerContentEncryptionConfiguration: t.Optional(
      t.Intersect([CustomerContentEncryptionConfigurationSchema, t.Unknown()]),
    ),
    EnableMinimumEncryptionConfiguration: t.Optional(
      t.Intersect([BoxedBooleanSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The configuration of the workgroup, which includes the location in Amazon S3 where query and calculation results are stored, the encryption option, if any, used for query and calculation results, whether the Amazon CloudWatch Metrics are enabled for the workgroup and whether workgroup settings override query settings, and the data usage limits for the amount of data scanned per query or per workgroup. The workgroup settings override is specified in <code>EnforceWorkGroupConfiguration</code> (true/false) in the <code>WorkGroupConfiguration</code>. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a>. ',
  },
)

export const WorkGroupDescriptionStringSchema = t.String({ minLength: 0, maxLength: 1024 })

export const CreateWorkGroupInputSchema = t.Object(
  {
    Name: t.Intersect([WorkGroupNameSchema, t.Unknown()]),
    Configuration: t.Optional(t.Intersect([WorkGroupConfigurationSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([WorkGroupDescriptionStringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateWorkGroupInput' },
)

export const DeleteCapacityReservationOutputSchema = t.Object({})

export const DeleteCapacityReservationInputSchema = t.Object(
  { Name: t.Intersect([CapacityReservationNameSchema, t.Unknown()]) },
  { title: 'DeleteCapacityReservationInput' },
)

export const DeleteDataCatalogOutputSchema = t.Object({})

export const DeleteDataCatalogInputSchema = t.Object(
  { Name: t.Intersect([CatalogNameStringSchema, t.Unknown()]) },
  { title: 'DeleteDataCatalogInput' },
)

export const DeleteNamedQueryOutputSchema = t.Object({})

export const DeleteNamedQueryInputSchema = t.Object(
  { NamedQueryId: t.Intersect([NamedQueryIdSchema, t.Unknown()]) },
  { title: 'DeleteNamedQueryInput' },
)

export const DeleteNotebookOutputSchema = t.Object({})

export const DeleteNotebookInputSchema = t.Object(
  { NotebookId: t.Intersect([NotebookIdSchema, t.Unknown()]) },
  { title: 'DeleteNotebookInput' },
)

export const DeletePreparedStatementOutputSchema = t.Object({})

export const DeletePreparedStatementInputSchema = t.Object(
  {
    StatementName: t.Intersect([StatementNameSchema, t.Unknown()]),
    WorkGroup: t.Intersect([WorkGroupNameSchema, t.Unknown()]),
  },
  { title: 'DeletePreparedStatementInput' },
)

export const DeleteWorkGroupOutputSchema = t.Object({})

export const DeleteWorkGroupInputSchema = t.Object(
  {
    WorkGroup: t.Intersect([WorkGroupNameSchema, t.Unknown()]),
    RecursiveDeleteOption: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteWorkGroupInput' },
)

export const NotebookTypeSchema = t.Literal('IPYNB')

export const NotebookMetadataSchema = t.Object(
  {
    NotebookId: t.Optional(t.Intersect([NotebookIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NotebookNameSchema, t.Unknown()])),
    WorkGroup: t.Optional(t.Intersect([WorkGroupNameSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([NotebookTypeSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  {
    description:
      'Contains metadata for notebook, including the notebook name, ID, workgroup, and time created.',
  },
)

export const PayloadSchema = t.String({ minLength: 1, maxLength: 10485760 })

export const ExportNotebookOutputSchema = t.Object({
  NotebookMetadata: t.Optional(t.Intersect([NotebookMetadataSchema, t.Unknown()])),
  Payload: t.Optional(t.Intersect([PayloadSchema, t.Unknown()])),
})

export const ExportNotebookInputSchema = t.Object(
  { NotebookId: t.Intersect([NotebookIdSchema, t.Unknown()]) },
  { title: 'ExportNotebookInput' },
)

export const CalculationExecutionIdSchema = t.String({ minLength: 1, maxLength: 36 })

export const S3UriSchema = t.String({ pattern: '^(https|s3|S3)://([^/]+)/?(.*)$', maxLength: 1024 })

export const CalculationExecutionStateSchema = t.UnionEnum(
  ['CREATING', 'CREATED', 'QUEUED', 'RUNNING', 'CANCELING', 'CANCELED', 'COMPLETED', 'FAILED'],
  { default: undefined },
)

export const CalculationStatusSchema = t.Object(
  {
    SubmissionDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    CompletionDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([CalculationExecutionStateSchema, t.Unknown()])),
    StateChangeReason: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
  },
  { description: 'Contains information about the status of a notebook calculation.' },
)

export const CalculationStatisticsSchema = t.Object(
  {
    DpuExecutionInMillis: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    Progress: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
  },
  { description: 'Contains statistics for a notebook calculation.' },
)

export const CalculationResultTypeSchema = t.String({
  pattern: '\\w+\\/[-+.\\w]+',
  minLength: 1,
  maxLength: 256,
})

export const CalculationResultSchema = t.Object(
  {
    StdOutS3Uri: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])),
    StdErrorS3Uri: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])),
    ResultS3Uri: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])),
    ResultType: t.Optional(t.Intersect([CalculationResultTypeSchema, t.Unknown()])),
  },
  { description: 'Contains information about an application-specific calculation result.' },
)

export const GetCalculationExecutionResponseSchema = t.Object({
  CalculationExecutionId: t.Optional(t.Intersect([CalculationExecutionIdSchema, t.Unknown()])),
  SessionId: t.Optional(t.Intersect([SessionIdSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
  WorkingDirectory: t.Optional(t.Intersect([S3UriSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([CalculationStatusSchema, t.Unknown()])),
  Statistics: t.Optional(t.Intersect([CalculationStatisticsSchema, t.Unknown()])),
  Result: t.Optional(t.Intersect([CalculationResultSchema, t.Unknown()])),
})

export const GetCalculationExecutionRequestSchema = t.Object(
  { CalculationExecutionId: t.Intersect([CalculationExecutionIdSchema, t.Unknown()]) },
  { title: 'GetCalculationExecutionRequest' },
)

export const CodeBlockSchema = t.String({ maxLength: 68000 })

export const GetCalculationExecutionCodeResponseSchema = t.Object({
  CodeBlock: t.Optional(t.Intersect([CodeBlockSchema, t.Unknown()])),
})

export const GetCalculationExecutionCodeRequestSchema = t.Object(
  { CalculationExecutionId: t.Intersect([CalculationExecutionIdSchema, t.Unknown()]) },
  { title: 'GetCalculationExecutionCodeRequest' },
)

export const GetCalculationExecutionStatusResponseSchema = t.Object({
  Status: t.Optional(t.Intersect([CalculationStatusSchema, t.Unknown()])),
  Statistics: t.Optional(t.Intersect([CalculationStatisticsSchema, t.Unknown()])),
})

export const GetCalculationExecutionStatusRequestSchema = t.Object(
  { CalculationExecutionId: t.Intersect([CalculationExecutionIdSchema, t.Unknown()]) },
  { title: 'GetCalculationExecutionStatusRequest' },
)

export const WorkGroupNamesListSchema = t.Array(WorkGroupNameSchema)

export const CapacityAssignmentSchema = t.Object(
  { WorkGroupNames: t.Optional(t.Intersect([WorkGroupNamesListSchema, t.Unknown()])) },
  { description: 'A mapping between one or more workgroups and a capacity reservation.' },
)

export const CapacityAssignmentsListSchema = t.Array(CapacityAssignmentSchema)

export const CapacityAssignmentConfigurationSchema = t.Object(
  {
    CapacityReservationName: t.Optional(t.Intersect([CapacityReservationNameSchema, t.Unknown()])),
    CapacityAssignments: t.Optional(t.Intersect([CapacityAssignmentsListSchema, t.Unknown()])),
  },
  {
    description:
      'Assigns Athena workgroups (and hence their queries) to capacity reservations. A capacity reservation can have only one capacity assignment configuration, but the capacity assignment configuration can be made up of multiple individual assignments. Each assignment specifies how Athena queries can consume capacity from the capacity reservation that their workgroup is mapped to.',
  },
)

export const GetCapacityAssignmentConfigurationOutputSchema = t.Object({
  CapacityAssignmentConfiguration: t.Intersect([
    CapacityAssignmentConfigurationSchema,
    t.Unknown(),
  ]),
})

export const GetCapacityAssignmentConfigurationInputSchema = t.Object(
  { CapacityReservationName: t.Intersect([CapacityReservationNameSchema, t.Unknown()]) },
  { title: 'GetCapacityAssignmentConfigurationInput' },
)

export const CapacityReservationStatusSchema = t.UnionEnum(
  ['PENDING', 'ACTIVE', 'CANCELLING', 'CANCELLED', 'FAILED', 'UPDATE_PENDING'],
  { default: undefined },
)

export const AllocatedDpusIntegerSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const CapacityAllocationStatusSchema = t.UnionEnum(['PENDING', 'SUCCEEDED', 'FAILED'], {
  default: undefined,
})

export const TimestampSchema = t.Date()

export const CapacityAllocationSchema = t.Object(
  {
    Status: t.Intersect([CapacityAllocationStatusSchema, t.Unknown()]),
    StatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RequestTime: t.Intersect([TimestampSchema, t.Unknown()]),
    RequestCompletionTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the submission time of a single allocation request for a capacity reservation and the most recent status of the attempted allocation.',
  },
)

export const CapacityReservationSchema = t.Object(
  {
    Name: t.Intersect([CapacityReservationNameSchema, t.Unknown()]),
    Status: t.Intersect([CapacityReservationStatusSchema, t.Unknown()]),
    TargetDpus: t.Intersect([TargetDpusIntegerSchema, t.Unknown()]),
    AllocatedDpus: t.Intersect([AllocatedDpusIntegerSchema, t.Unknown()]),
    LastAllocation: t.Optional(CapacityAllocationSchema),
    LastSuccessfulAllocationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  {
    description:
      'A reservation for a specified number of data processing units (DPUs). When a reservation is initially created, it has no DPUs. Athena allocates DPUs until the allocated amount equals the requested amount.',
  },
)

export const GetCapacityReservationOutputSchema = t.Object({
  CapacityReservation: t.Intersect([CapacityReservationSchema, t.Unknown()]),
})

export const GetCapacityReservationInputSchema = t.Object(
  { Name: t.Intersect([CapacityReservationNameSchema, t.Unknown()]) },
  { title: 'GetCapacityReservationInput' },
)

export const DataCatalogSchema = t.Object(
  {
    Name: t.Intersect([CatalogNameStringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    Type: t.Intersect([DataCatalogTypeSchema, t.Unknown()]),
    Parameters: t.Optional(t.Intersect([ParametersMapSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains information about a data catalog in an Amazon Web Services account.</p> <note> <p>In the Athena console, data catalogs are listed as "data sources" on the <b>Data sources</b> page under the <b>Data source name</b> column.</p> </note>',
  },
)

export const GetDataCatalogOutputSchema = t.Object({
  DataCatalog: t.Optional(t.Intersect([DataCatalogSchema, t.Unknown()])),
})

export const GetDataCatalogInputSchema = t.Object(
  { Name: t.Intersect([CatalogNameStringSchema, t.Unknown()]) },
  { title: 'GetDataCatalogInput' },
)

export const DatabaseSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersMapSchema, t.Unknown()])),
  },
  { description: 'Contains metadata information for a database in a data catalog.' },
)

export const GetDatabaseOutputSchema = t.Object({
  Database: t.Optional(t.Intersect([DatabaseSchema, t.Unknown()])),
})

export const GetDatabaseInputSchema = t.Object(
  {
    CatalogName: t.Intersect([CatalogNameStringSchema, t.Unknown()]),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
  },
  { title: 'GetDatabaseInput' },
)

export const MetadataExceptionSchema = t.Unknown()

export const GetNamedQueryOutputSchema = t.Object({
  NamedQuery: t.Optional(t.Intersect([NamedQuerySchema, t.Unknown()])),
})

export const GetNamedQueryInputSchema = t.Object(
  { NamedQueryId: t.Intersect([NamedQueryIdSchema, t.Unknown()]) },
  { title: 'GetNamedQueryInput' },
)

export const GetNotebookMetadataOutputSchema = t.Object({
  NotebookMetadata: t.Optional(t.Intersect([NotebookMetadataSchema, t.Unknown()])),
})

export const GetNotebookMetadataInputSchema = t.Object(
  { NotebookId: t.Intersect([NotebookIdSchema, t.Unknown()]) },
  { title: 'GetNotebookMetadataInput' },
)

export const GetPreparedStatementOutputSchema = t.Object({
  PreparedStatement: t.Optional(t.Intersect([PreparedStatementSchema, t.Unknown()])),
})

export const GetPreparedStatementInputSchema = t.Object(
  {
    StatementName: t.Intersect([StatementNameSchema, t.Unknown()]),
    WorkGroup: t.Intersect([WorkGroupNameSchema, t.Unknown()]),
  },
  { title: 'GetPreparedStatementInput' },
)

export const GetQueryExecutionOutputSchema = t.Object({
  QueryExecution: t.Optional(t.Intersect([QueryExecutionSchema, t.Unknown()])),
})

export const GetQueryExecutionInputSchema = t.Object(
  { QueryExecutionId: t.Intersect([QueryExecutionIdSchema, t.Unknown()]) },
  { title: 'GetQueryExecutionInput' },
)

export const DatumStringSchema = t.String()

export const DatumSchema = t.Object(
  { VarCharValue: t.Optional(t.Intersect([DatumStringSchema, t.Unknown()])) },
  { description: 'A piece of data (a field in the table).' },
)

export const DatumListSchema = t.Array(DatumSchema)

export const RowSchema = t.Object(
  { Data: t.Optional(t.Intersect([DatumListSchema, t.Unknown()])) },
  { description: 'The rows that make up a query result table.' },
)

export const RowListSchema = t.Array(RowSchema)

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const ColumnNullableSchema = t.UnionEnum(['NOT_NULL', 'NULLABLE', 'UNKNOWN'], {
  default: undefined,
})

export const ColumnInfoSchema = t.Object(
  {
    CatalogName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SchemaName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TableName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Label: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Type: t.Intersect([StringSchema, t.Unknown()]),
    Precision: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Scale: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Nullable: t.Optional(t.Intersect([ColumnNullableSchema, t.Unknown()])),
    CaseSensitive: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Information about the columns in a query execution result.' },
)

export const ColumnInfoListSchema = t.Array(ColumnInfoSchema)

export const ResultSetMetadataSchema = t.Object(
  { ColumnInfo: t.Optional(t.Intersect([ColumnInfoListSchema, t.Unknown()])) },
  {
    description:
      'The metadata that describes the column structure and data types of a table of query results. To return a <code>ResultSetMetadata</code> object, use <a>GetQueryResults</a>.',
  },
)

export const ResultSetSchema = t.Object(
  {
    Rows: t.Optional(t.Intersect([RowListSchema, t.Unknown()])),
    ResultSetMetadata: t.Optional(t.Intersect([ResultSetMetadataSchema, t.Unknown()])),
  },
  {
    description:
      'The metadata and rows that make up a query result set. The metadata describes the column structure and data types. To return a <code>ResultSet</code> object, use <a>GetQueryResults</a>.',
  },
)

export const TokenSchema = t.String({ minLength: 1, maxLength: 1024 })

export const GetQueryResultsOutputSchema = t.Object({
  UpdateCount: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  ResultSet: t.Optional(t.Intersect([ResultSetSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const MaxQueryResultsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const GetQueryResultsInputSchema = t.Object(
  {
    QueryExecutionId: t.Intersect([QueryExecutionIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxQueryResultsSchema, t.Unknown()])),
  },
  { title: 'GetQueryResultsInput' },
)

export const QueryRuntimeStatisticsTimelineSchema = t.Object(
  {
    QueryQueueTimeInMillis: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    QueryPlanningTimeInMillis: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    EngineExecutionTimeInMillis: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    ServiceProcessingTimeInMillis: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    TotalExecutionTimeInMillis: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    description:
      'Timeline statistics such as query queue time, planning time, execution time, service processing time, and total execution time.',
  },
)

export const QueryRuntimeStatisticsRowsSchema = t.Object(
  {
    InputRows: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    InputBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    OutputBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    OutputRows: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    description:
      'Statistics such as input rows and bytes read by the query, rows and bytes output by the query, and the number of rows written by the query.',
  },
)

export const StringListSchema = t.Array(StringSchema)

export const QueryStagePlanNodeSchema = t.Recursive((Self) =>
  t.Object(
    {
      Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
      Identifier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
      Children: t.Optional(t.Intersect([t.Array(Self), t.Unknown()])),
      RemoteSources: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    },
    {
      description:
        'Stage plan information such as name, identifier, sub plans, and remote sources.',
    },
  ),
)

export const QueryStagePlanNodesSchema = t.Array(QueryStagePlanNodeSchema)

export const QueryStageSchema = t.Recursive((Self) =>
  t.Object(
    {
      StageId: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
      State: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
      OutputBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
      OutputRows: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
      InputBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
      InputRows: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
      ExecutionTime: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
      QueryStagePlan: t.Optional(t.Intersect([QueryStagePlanNodeSchema, t.Unknown()])),
      SubStages: t.Optional(t.Intersect([t.Array(Self), t.Unknown()])),
    },
    {
      description:
        'Stage statistics such as input and output rows and bytes, execution time and stage state. This information also includes substages and the query stage plan.',
    },
  ),
)

export const QueryStagesSchema = t.Array(QueryStageSchema)

export const QueryRuntimeStatisticsSchema = t.Object(
  {
    Timeline: t.Optional(QueryRuntimeStatisticsTimelineSchema),
    Rows: t.Optional(QueryRuntimeStatisticsRowsSchema),
    OutputStage: t.Optional(t.Intersect([QueryStageSchema, t.Unknown()])),
  },
  {
    description:
      'The query execution timeline, statistics on input and output rows and bytes, and the different query stages that form the query execution plan.',
  },
)

export const GetQueryRuntimeStatisticsOutputSchema = t.Object({
  QueryRuntimeStatistics: t.Optional(t.Intersect([QueryRuntimeStatisticsSchema, t.Unknown()])),
})

export const GetQueryRuntimeStatisticsInputSchema = t.Object(
  { QueryExecutionId: t.Intersect([QueryExecutionIdSchema, t.Unknown()]) },
  { title: 'GetQueryRuntimeStatisticsInput' },
)

export const CoordinatorDpuSizeSchema = t.Integer({ minimum: 1, maximum: 1 })

export const MaxConcurrentDpusSchema = t.Integer({ minimum: 2, maximum: 5000 })

export const DefaultExecutorDpuSizeSchema = t.Integer({ minimum: 1, maximum: 1 })

export const EngineConfigurationSchema = t.Object(
  {
    CoordinatorDpuSize: t.Optional(t.Intersect([CoordinatorDpuSizeSchema, t.Unknown()])),
    MaxConcurrentDpus: t.Intersect([MaxConcurrentDpusSchema, t.Unknown()]),
    DefaultExecutorDpuSize: t.Optional(t.Intersect([DefaultExecutorDpuSizeSchema, t.Unknown()])),
    AdditionalConfigs: t.Optional(t.Intersect([ParametersMapSchema, t.Unknown()])),
    SparkProperties: t.Optional(t.Intersect([ParametersMapSchema, t.Unknown()])),
  },
  {
    description:
      'Contains data processing unit (DPU) configuration settings and parameter mappings for a notebook engine.',
  },
)

export const SessionConfigurationSchema = t.Object(
  {
    ExecutionRole: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    WorkingDirectory: t.Optional(t.Intersect([ResultOutputLocationSchema, t.Unknown()])),
    IdleTimeoutSeconds: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    EncryptionConfiguration: t.Optional(EncryptionConfigurationSchema),
  },
  { description: 'Contains session configuration information.' },
)

export const SessionStateSchema = t.UnionEnum(
  ['CREATING', 'CREATED', 'IDLE', 'BUSY', 'TERMINATING', 'TERMINATED', 'DEGRADED', 'FAILED'],
  { default: undefined },
)

export const SessionStatusSchema = t.Object(
  {
    StartDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    LastModifiedDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    EndDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    IdleSinceDateTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([SessionStateSchema, t.Unknown()])),
    StateChangeReason: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
  },
  { description: 'Contains information about the status of a session.' },
)

export const SessionStatisticsSchema = t.Object(
  { DpuExecutionInMillis: t.Optional(t.Intersect([LongSchema, t.Unknown()])) },
  { description: 'Contains statistics for a session.' },
)

export const GetSessionResponseSchema = t.Object({
  SessionId: t.Optional(t.Intersect([SessionIdSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
  WorkGroup: t.Optional(t.Intersect([WorkGroupNameSchema, t.Unknown()])),
  EngineVersion: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
  EngineConfiguration: t.Optional(t.Intersect([EngineConfigurationSchema, t.Unknown()])),
  NotebookVersion: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
  SessionConfiguration: t.Optional(t.Intersect([SessionConfigurationSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([SessionStatusSchema, t.Unknown()])),
  Statistics: t.Optional(t.Intersect([SessionStatisticsSchema, t.Unknown()])),
})

export const GetSessionRequestSchema = t.Object(
  { SessionId: t.Intersect([SessionIdSchema, t.Unknown()]) },
  { title: 'GetSessionRequest' },
)

export const GetSessionStatusResponseSchema = t.Object({
  SessionId: t.Optional(t.Intersect([SessionIdSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([SessionStatusSchema, t.Unknown()])),
})

export const GetSessionStatusRequestSchema = t.Object(
  { SessionId: t.Intersect([SessionIdSchema, t.Unknown()]) },
  { title: 'GetSessionStatusRequest' },
)

export const TableTypeStringSchema = t.String({ maxLength: 255 })

export const TypeStringSchema = t.String({ minLength: 0, maxLength: 4096 })

export const CommentStringSchema = t.String({ minLength: 0, maxLength: 255 })

export const ColumnSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    Type: t.Optional(t.Intersect([TypeStringSchema, t.Unknown()])),
    Comment: t.Optional(t.Intersect([CommentStringSchema, t.Unknown()])),
  },
  { description: 'Contains metadata for a column in a table.' },
)

export const ColumnListSchema = t.Array(ColumnSchema)

export const TableMetadataSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    CreateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastAccessTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    TableType: t.Optional(t.Intersect([TableTypeStringSchema, t.Unknown()])),
    Columns: t.Optional(t.Intersect([ColumnListSchema, t.Unknown()])),
    PartitionKeys: t.Optional(t.Intersect([ColumnListSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersMapSchema, t.Unknown()])),
  },
  { description: 'Contains metadata for a table.' },
)

export const GetTableMetadataOutputSchema = t.Object({
  TableMetadata: t.Optional(t.Intersect([TableMetadataSchema, t.Unknown()])),
})

export const GetTableMetadataInputSchema = t.Object(
  {
    CatalogName: t.Intersect([CatalogNameStringSchema, t.Unknown()]),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    TableName: t.Intersect([NameStringSchema, t.Unknown()]),
  },
  { title: 'GetTableMetadataInput' },
)

export const WorkGroupStateSchema = t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined })

export const WorkGroupSchema = t.Object(
  {
    Name: t.Intersect([WorkGroupNameSchema, t.Unknown()]),
    State: t.Optional(t.Intersect([WorkGroupStateSchema, t.Unknown()])),
    Configuration: t.Optional(t.Intersect([WorkGroupConfigurationSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([WorkGroupDescriptionStringSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  {
    description:
      'A workgroup, which contains a name, description, creation time, state, and other configuration, listed under <a>WorkGroup$Configuration</a>. Each workgroup enables you to isolate queries for you or your group of users from other queries in the same account, to configure the query results location and the encryption configuration (known as workgroup settings), to enable sending query metrics to Amazon CloudWatch, and to establish per-query data usage control limits for all queries in a workgroup. The workgroup settings override is specified in <code>EnforceWorkGroupConfiguration</code> (true/false) in the <code>WorkGroupConfiguration</code>. See <a>WorkGroupConfiguration$EnforceWorkGroupConfiguration</a>.',
  },
)

export const GetWorkGroupOutputSchema = t.Object({
  WorkGroup: t.Optional(t.Intersect([WorkGroupSchema, t.Unknown()])),
})

export const GetWorkGroupInputSchema = t.Object(
  { WorkGroup: t.Intersect([WorkGroupNameSchema, t.Unknown()]) },
  { title: 'GetWorkGroupInput' },
)

export const ImportNotebookOutputSchema = t.Object({
  NotebookId: t.Optional(t.Intersect([NotebookIdSchema, t.Unknown()])),
})

export const ImportNotebookInputSchema = t.Object(
  {
    WorkGroup: t.Intersect([WorkGroupNameSchema, t.Unknown()]),
    Name: t.Intersect([NotebookNameSchema, t.Unknown()]),
    Payload: t.Intersect([PayloadSchema, t.Unknown()]),
    Type: t.Intersect([NotebookTypeSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  },
  { title: 'ImportNotebookInput' },
)

export const SupportedDPUSizeListSchema = t.Array(IntegerSchema)

export const ApplicationDPUSizesSchema = t.Object(
  {
    ApplicationRuntimeId: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    SupportedDPUSizes: t.Optional(t.Intersect([SupportedDPUSizeListSchema, t.Unknown()])),
  },
  { description: 'Contains the application runtime IDs and their supported DPU sizes.' },
)

export const ApplicationDPUSizesListSchema = t.Array(ApplicationDPUSizesSchema)

export const ListApplicationDPUSizesOutputSchema = t.Object({
  ApplicationDPUSizes: t.Optional(t.Intersect([ApplicationDPUSizesListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const MaxApplicationDPUSizesCountSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListApplicationDPUSizesInputSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([MaxApplicationDPUSizesCountSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  { title: 'ListApplicationDPUSizesInput' },
)

export const SessionManagerTokenSchema = t.String({ maxLength: 2048 })

export const CalculationSummarySchema = t.Object(
  {
    CalculationExecutionId: t.Optional(t.Intersect([CalculationExecutionIdSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([CalculationStatusSchema, t.Unknown()])),
  },
  { description: 'Summary information for a notebook calculation.' },
)

export const CalculationsListSchema = t.Array(CalculationSummarySchema, {
  minItems: 0,
  maxItems: 100,
})

export const ListCalculationExecutionsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([SessionManagerTokenSchema, t.Unknown()])),
  Calculations: t.Optional(t.Intersect([CalculationsListSchema, t.Unknown()])),
})

export const MaxCalculationsCountSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListCalculationExecutionsRequestSchema = t.Object(
  {
    SessionId: t.Intersect([SessionIdSchema, t.Unknown()]),
    StateFilter: t.Optional(t.Intersect([CalculationExecutionStateSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxCalculationsCountSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([SessionManagerTokenSchema, t.Unknown()])),
  },
  { title: 'ListCalculationExecutionsRequest' },
)

export const CapacityReservationsListSchema = t.Array(CapacityReservationSchema)

export const ListCapacityReservationsOutputSchema = t.Object({
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  CapacityReservations: t.Intersect([CapacityReservationsListSchema, t.Unknown()]),
})

export const MaxCapacityReservationsCountSchema = t.Integer({ minimum: 1, maximum: 50 })

export const ListCapacityReservationsInputSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxCapacityReservationsCountSchema, t.Unknown()])),
  },
  { title: 'ListCapacityReservationsInput' },
)

export const DataCatalogSummarySchema = t.Object(
  {
    CatalogName: t.Optional(t.Intersect([CatalogNameStringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([DataCatalogTypeSchema, t.Unknown()])),
  },
  {
    description: 'The summary information for the data catalog, which includes its name and type.',
  },
)

export const DataCatalogSummaryListSchema = t.Array(DataCatalogSummarySchema)

export const ListDataCatalogsOutputSchema = t.Object({
  DataCatalogsSummary: t.Optional(t.Intersect([DataCatalogSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const MaxDataCatalogsCountSchema = t.Integer({ minimum: 2, maximum: 50 })

export const ListDataCatalogsInputSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxDataCatalogsCountSchema, t.Unknown()])),
  },
  { title: 'ListDataCatalogsInput' },
)

export const DatabaseListSchema = t.Array(DatabaseSchema)

export const ListDatabasesOutputSchema = t.Object({
  DatabaseList: t.Optional(t.Intersect([DatabaseListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const MaxDatabasesCountSchema = t.Integer({ minimum: 1, maximum: 50 })

export const ListDatabasesInputSchema = t.Object(
  {
    CatalogName: t.Intersect([CatalogNameStringSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxDatabasesCountSchema, t.Unknown()])),
  },
  { title: 'ListDatabasesInput' },
)

export const EngineVersionsListSchema = t.Array(EngineVersionSchema, { minItems: 0, maxItems: 10 })

export const ListEngineVersionsOutputSchema = t.Object({
  EngineVersions: t.Optional(t.Intersect([EngineVersionsListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const MaxEngineVersionsCountSchema = t.Integer({ minimum: 1, maximum: 10 })

export const ListEngineVersionsInputSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxEngineVersionsCountSchema, t.Unknown()])),
  },
  { title: 'ListEngineVersionsInput' },
)

export const ExecutorIdSchema = t.String({ pattern: '.*', maxLength: 100000 })

export const ExecutorTypeSchema = t.UnionEnum(['COORDINATOR', 'GATEWAY', 'WORKER'], {
  default: undefined,
})

export const ExecutorStateSchema = t.UnionEnum(
  ['CREATING', 'CREATED', 'REGISTERED', 'TERMINATING', 'TERMINATED', 'FAILED'],
  { default: undefined },
)

export const ExecutorsSummarySchema = t.Object(
  {
    ExecutorId: t.Intersect([ExecutorIdSchema, t.Unknown()]),
    ExecutorType: t.Optional(t.Intersect([ExecutorTypeSchema, t.Unknown()])),
    StartDateTime: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    TerminationDateTime: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    ExecutorState: t.Optional(t.Intersect([ExecutorStateSchema, t.Unknown()])),
    ExecutorSize: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  { description: 'Contains summary information about an executor.' },
)

export const ExecutorsSummaryListSchema = t.Array(ExecutorsSummarySchema)

export const ListExecutorsResponseSchema = t.Object({
  SessionId: t.Intersect([SessionIdSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([SessionManagerTokenSchema, t.Unknown()])),
  ExecutorsSummary: t.Optional(t.Intersect([ExecutorsSummaryListSchema, t.Unknown()])),
})

export const MaxListExecutorsCountSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListExecutorsRequestSchema = t.Object(
  {
    SessionId: t.Intersect([SessionIdSchema, t.Unknown()]),
    ExecutorStateFilter: t.Optional(t.Intersect([ExecutorStateSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxListExecutorsCountSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([SessionManagerTokenSchema, t.Unknown()])),
  },
  { title: 'ListExecutorsRequest' },
)

export const ListNamedQueriesOutputSchema = t.Object({
  NamedQueryIds: t.Optional(t.Intersect([NamedQueryIdListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const MaxNamedQueriesCountSchema = t.Integer({ minimum: 0, maximum: 50 })

export const ListNamedQueriesInputSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxNamedQueriesCountSchema, t.Unknown()])),
    WorkGroup: t.Optional(t.Intersect([WorkGroupNameSchema, t.Unknown()])),
  },
  { title: 'ListNamedQueriesInput' },
)

export const NotebookMetadataArraySchema = t.Array(NotebookMetadataSchema)

export const ListNotebookMetadataOutputSchema = t.Object({
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  NotebookMetadataList: t.Optional(t.Intersect([NotebookMetadataArraySchema, t.Unknown()])),
})

export const FilterDefinitionSchema = t.Object(
  { Name: t.Optional(t.Intersect([NotebookNameSchema, t.Unknown()])) },
  { description: 'A string for searching notebook names.' },
)

export const MaxNotebooksCountSchema = t.Integer({ minimum: 1, maximum: 50 })

export const ListNotebookMetadataInputSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterDefinitionSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxNotebooksCountSchema, t.Unknown()])),
    WorkGroup: t.Intersect([WorkGroupNameSchema, t.Unknown()]),
  },
  { title: 'ListNotebookMetadataInput' },
)

export const NotebookSessionSummarySchema = t.Object(
  {
    SessionId: t.Optional(t.Intersect([SessionIdSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  { description: 'Contains the notebook session ID and notebook session creation time.' },
)

export const NotebookSessionsListSchema = t.Array(NotebookSessionSummarySchema, {
  minItems: 0,
  maxItems: 10,
  description: 'A list of notebook sessions.',
})

export const ListNotebookSessionsResponseSchema = t.Object({
  NotebookSessionsList: t.Intersect([NotebookSessionsListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const MaxSessionsCountSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListNotebookSessionsRequestSchema = t.Object(
  {
    NotebookId: t.Intersect([NotebookIdSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxSessionsCountSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  { title: 'ListNotebookSessionsRequest' },
)

export const PreparedStatementSummarySchema = t.Object(
  {
    StatementName: t.Optional(t.Intersect([StatementNameSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  { description: 'The name and last modified time of the prepared statement.' },
)

export const PreparedStatementsListSchema = t.Array(PreparedStatementSummarySchema, {
  minItems: 0,
  maxItems: 50,
})

export const ListPreparedStatementsOutputSchema = t.Object({
  PreparedStatements: t.Optional(t.Intersect([PreparedStatementsListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const MaxPreparedStatementsCountSchema = t.Integer({ minimum: 1, maximum: 50 })

export const ListPreparedStatementsInputSchema = t.Object(
  {
    WorkGroup: t.Intersect([WorkGroupNameSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxPreparedStatementsCountSchema, t.Unknown()])),
  },
  { title: 'ListPreparedStatementsInput' },
)

export const ListQueryExecutionsOutputSchema = t.Object({
  QueryExecutionIds: t.Optional(t.Intersect([QueryExecutionIdListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const MaxQueryExecutionsCountSchema = t.Integer({ minimum: 0, maximum: 50 })

export const ListQueryExecutionsInputSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxQueryExecutionsCountSchema, t.Unknown()])),
    WorkGroup: t.Optional(t.Intersect([WorkGroupNameSchema, t.Unknown()])),
  },
  { title: 'ListQueryExecutionsInput' },
)

export const SessionSummarySchema = t.Object(
  {
    SessionId: t.Optional(t.Intersect([SessionIdSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([EngineVersionSchema, t.Unknown()])),
    NotebookVersion: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([SessionStatusSchema, t.Unknown()])),
  },
  { description: 'Contains summary information about a session.' },
)

export const SessionsListSchema = t.Array(SessionSummarySchema, { minItems: 0, maxItems: 100 })

export const ListSessionsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([SessionManagerTokenSchema, t.Unknown()])),
  Sessions: t.Optional(t.Intersect([SessionsListSchema, t.Unknown()])),
})

export const ListSessionsRequestSchema = t.Object(
  {
    WorkGroup: t.Intersect([WorkGroupNameSchema, t.Unknown()]),
    StateFilter: t.Optional(t.Intersect([SessionStateSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxSessionsCountSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([SessionManagerTokenSchema, t.Unknown()])),
  },
  { title: 'ListSessionsRequest' },
)

export const TableMetadataListSchema = t.Array(TableMetadataSchema)

export const ListTableMetadataOutputSchema = t.Object({
  TableMetadataList: t.Optional(t.Intersect([TableMetadataListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ExpressionStringSchema = t.String({ minLength: 0, maxLength: 256 })

export const MaxTableMetadataCountSchema = t.Integer({ minimum: 1, maximum: 50 })

export const ListTableMetadataInputSchema = t.Object(
  {
    CatalogName: t.Intersect([CatalogNameStringSchema, t.Unknown()]),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    Expression: t.Optional(t.Intersect([ExpressionStringSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxTableMetadataCountSchema, t.Unknown()])),
  },
  { title: 'ListTableMetadataInput' },
)

export const ListTagsForResourceOutputSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const AmazonResourceNameSchema = t.String({ minLength: 1, maxLength: 1011 })

export const MaxTagsCountSchema = t.Integer({ minimum: 75, maximum: 9007199254740991 })

export const ListTagsForResourceInputSchema = t.Object(
  {
    ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxTagsCountSchema, t.Unknown()])),
  },
  { title: 'ListTagsForResourceInput' },
)

export const WorkGroupSummarySchema = t.Object(
  {
    Name: t.Optional(t.Intersect([WorkGroupNameSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([WorkGroupStateSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([WorkGroupDescriptionStringSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([EngineVersionSchema, t.Unknown()])),
  },
  {
    description:
      'The summary information for the workgroup, which includes its name, state, description, and the date and time it was created.',
  },
)

export const WorkGroupsListSchema = t.Array(WorkGroupSummarySchema, { minItems: 0, maxItems: 50 })

export const ListWorkGroupsOutputSchema = t.Object({
  WorkGroups: t.Optional(t.Intersect([WorkGroupsListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const MaxWorkGroupsCountSchema = t.Integer({ minimum: 1, maximum: 50 })

export const ListWorkGroupsInputSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxWorkGroupsCountSchema, t.Unknown()])),
  },
  { title: 'ListWorkGroupsInput' },
)

export const PutCapacityAssignmentConfigurationOutputSchema = t.Object({})

export const PutCapacityAssignmentConfigurationInputSchema = t.Object(
  {
    CapacityReservationName: t.Intersect([CapacityReservationNameSchema, t.Unknown()]),
    CapacityAssignments: t.Intersect([CapacityAssignmentsListSchema, t.Unknown()]),
  },
  { title: 'PutCapacityAssignmentConfigurationInput' },
)

export const StartCalculationExecutionResponseSchema = t.Object({
  CalculationExecutionId: t.Optional(t.Intersect([CalculationExecutionIdSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([CalculationExecutionStateSchema, t.Unknown()])),
})

export const CalculationConfigurationSchema = t.Object(
  { CodeBlock: t.Optional(t.Intersect([CodeBlockSchema, t.Unknown()])) },
  { description: 'Contains configuration information for the calculation.' },
)

export const StartCalculationExecutionRequestSchema = t.Object(
  {
    SessionId: t.Intersect([SessionIdSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    CalculationConfiguration: t.Optional(
      t.Intersect([CalculationConfigurationSchema, t.Unknown()]),
    ),
    CodeBlock: t.Optional(t.Intersect([CodeBlockSchema, t.Unknown()])),
    ClientRequestToken: t.Optional(t.Intersect([IdempotencyTokenSchema, t.Unknown()])),
  },
  { title: 'StartCalculationExecutionRequest' },
)

export const StartQueryExecutionOutputSchema = t.Object({
  QueryExecutionId: t.Optional(t.Intersect([QueryExecutionIdSchema, t.Unknown()])),
})

export const StartQueryExecutionInputSchema = t.Object(
  {
    QueryString: t.Intersect([QueryStringSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([IdempotencyTokenSchema, t.Unknown()])),
    QueryExecutionContext: t.Optional(t.Intersect([QueryExecutionContextSchema, t.Unknown()])),
    ResultConfiguration: t.Optional(t.Intersect([ResultConfigurationSchema, t.Unknown()])),
    WorkGroup: t.Optional(t.Intersect([WorkGroupNameSchema, t.Unknown()])),
    ExecutionParameters: t.Optional(t.Intersect([ExecutionParametersSchema, t.Unknown()])),
    ResultReuseConfiguration: t.Optional(
      t.Intersect([ResultReuseConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'StartQueryExecutionInput' },
)

export const StartSessionResponseSchema = t.Object({
  SessionId: t.Optional(t.Intersect([SessionIdSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([SessionStateSchema, t.Unknown()])),
})

export const SessionIdleTimeoutInMinutesSchema = t.Integer({ minimum: 1, maximum: 480 })

export const StartSessionRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    WorkGroup: t.Intersect([WorkGroupNameSchema, t.Unknown()]),
    EngineConfiguration: t.Intersect([EngineConfigurationSchema, t.Unknown()]),
    NotebookVersion: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    SessionIdleTimeoutInMinutes: t.Optional(
      t.Intersect([SessionIdleTimeoutInMinutesSchema, t.Unknown()]),
    ),
    ClientRequestToken: t.Optional(t.Intersect([IdempotencyTokenSchema, t.Unknown()])),
  },
  { title: 'StartSessionRequest' },
)

export const SessionAlreadyExistsExceptionSchema = t.Unknown()

export const StopCalculationExecutionResponseSchema = t.Object({
  State: t.Optional(t.Intersect([CalculationExecutionStateSchema, t.Unknown()])),
})

export const StopCalculationExecutionRequestSchema = t.Object(
  { CalculationExecutionId: t.Intersect([CalculationExecutionIdSchema, t.Unknown()]) },
  { title: 'StopCalculationExecutionRequest' },
)

export const StopQueryExecutionOutputSchema = t.Object({})

export const StopQueryExecutionInputSchema = t.Object(
  { QueryExecutionId: t.Intersect([QueryExecutionIdSchema, t.Unknown()]) },
  { title: 'StopQueryExecutionInput' },
)

export const TagResourceOutputSchema = t.Object({})

export const TagResourceInputSchema = t.Object(
  {
    ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceInput' },
)

export const TerminateSessionResponseSchema = t.Object({
  State: t.Optional(t.Intersect([SessionStateSchema, t.Unknown()])),
})

export const TerminateSessionRequestSchema = t.Object(
  { SessionId: t.Intersect([SessionIdSchema, t.Unknown()]) },
  { title: 'TerminateSessionRequest' },
)

export const UntagResourceOutputSchema = t.Object({})

export const TagKeyListSchema = t.Array(TagKeySchema)

export const UntagResourceInputSchema = t.Object(
  {
    ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceInput' },
)

export const UpdateCapacityReservationOutputSchema = t.Object({})

export const UpdateCapacityReservationInputSchema = t.Object(
  {
    TargetDpus: t.Intersect([TargetDpusIntegerSchema, t.Unknown()]),
    Name: t.Intersect([CapacityReservationNameSchema, t.Unknown()]),
  },
  { title: 'UpdateCapacityReservationInput' },
)

export const UpdateDataCatalogOutputSchema = t.Object({})

export const UpdateDataCatalogInputSchema = t.Object(
  {
    Name: t.Intersect([CatalogNameStringSchema, t.Unknown()]),
    Type: t.Intersect([DataCatalogTypeSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersMapSchema, t.Unknown()])),
  },
  { title: 'UpdateDataCatalogInput' },
)

export const UpdateNamedQueryOutputSchema = t.Object({})

export const NamedQueryDescriptionStringSchema = t.String({ minLength: 0, maxLength: 1024 })

export const UpdateNamedQueryInputSchema = t.Object(
  {
    NamedQueryId: t.Intersect([NamedQueryIdSchema, t.Unknown()]),
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([NamedQueryDescriptionStringSchema, t.Unknown()])),
    QueryString: t.Intersect([QueryStringSchema, t.Unknown()]),
  },
  { title: 'UpdateNamedQueryInput' },
)

export const UpdateNotebookOutputSchema = t.Object({})

export const UpdateNotebookInputSchema = t.Object(
  {
    NotebookId: t.Intersect([NotebookIdSchema, t.Unknown()]),
    Payload: t.Intersect([PayloadSchema, t.Unknown()]),
    Type: t.Intersect([NotebookTypeSchema, t.Unknown()]),
    SessionId: t.Optional(t.Intersect([SessionIdSchema, t.Unknown()])),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  },
  { title: 'UpdateNotebookInput' },
)

export const UpdateNotebookMetadataOutputSchema = t.Object({})

export const UpdateNotebookMetadataInputSchema = t.Object(
  {
    NotebookId: t.Intersect([NotebookIdSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    Name: t.Intersect([NotebookNameSchema, t.Unknown()]),
  },
  { title: 'UpdateNotebookMetadataInput' },
)

export const UpdatePreparedStatementOutputSchema = t.Object({})

export const UpdatePreparedStatementInputSchema = t.Object(
  {
    StatementName: t.Intersect([StatementNameSchema, t.Unknown()]),
    WorkGroup: t.Intersect([WorkGroupNameSchema, t.Unknown()]),
    QueryStatement: t.Intersect([QueryStringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
  },
  { title: 'UpdatePreparedStatementInput' },
)

export const UpdateWorkGroupOutputSchema = t.Object({})

export const ResultConfigurationUpdatesSchema = t.Object(
  {
    OutputLocation: t.Optional(t.Intersect([ResultOutputLocationSchema, t.Unknown()])),
    RemoveOutputLocation: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    EncryptionConfiguration: t.Optional(t.Intersect([EncryptionConfigurationSchema, t.Unknown()])),
    RemoveEncryptionConfiguration: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    ExpectedBucketOwner: t.Optional(t.Intersect([AwsAccountIdSchema, t.Unknown()])),
    RemoveExpectedBucketOwner: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    AclConfiguration: t.Optional(t.Intersect([AclConfigurationSchema, t.Unknown()])),
    RemoveAclConfiguration: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
  },
  {
    description:
      'The information about the updates in the query results, such as output location and encryption configuration for the query results.',
  },
)

export const WorkGroupConfigurationUpdatesSchema = t.Object(
  {
    EnforceWorkGroupConfiguration: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    ResultConfigurationUpdates: t.Optional(
      t.Intersect([ResultConfigurationUpdatesSchema, t.Unknown()]),
    ),
    PublishCloudWatchMetricsEnabled: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    BytesScannedCutoffPerQuery: t.Optional(
      t.Intersect([BytesScannedCutoffValueSchema, t.Unknown()]),
    ),
    RemoveBytesScannedCutoffPerQuery: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    RequesterPaysEnabled: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    EngineVersion: t.Optional(t.Intersect([EngineVersionSchema, t.Unknown()])),
    RemoveCustomerContentEncryptionConfiguration: t.Optional(
      t.Intersect([BoxedBooleanSchema, t.Unknown()]),
    ),
    AdditionalConfiguration: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    ExecutionRole: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    CustomerContentEncryptionConfiguration: t.Optional(
      CustomerContentEncryptionConfigurationSchema,
    ),
    EnableMinimumEncryptionConfiguration: t.Optional(
      t.Intersect([BoxedBooleanSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The configuration information that will be updated for this workgroup, which includes the location in Amazon S3 where query and calculation results are stored, the encryption option, if any, used for query results, whether the Amazon CloudWatch Metrics are enabled for the workgroup, whether the workgroup settings override the client-side settings, and the data usage limit for the amount of bytes scanned per query, if it is specified.',
  },
)

export const UpdateWorkGroupInputSchema = t.Object(
  {
    WorkGroup: t.Intersect([WorkGroupNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([WorkGroupDescriptionStringSchema, t.Unknown()])),
    ConfigurationUpdates: t.Optional(
      t.Intersect([WorkGroupConfigurationUpdatesSchema, t.Unknown()]),
    ),
    State: t.Optional(t.Intersect([WorkGroupStateSchema, t.Unknown()])),
  },
  { title: 'UpdateWorkGroupInput' },
)

export const KeyStringSchema = t.String({ minLength: 1, maxLength: 255 })
